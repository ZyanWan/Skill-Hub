/**
 * 测试修复建议脚本
 * 分析测试失败原因并提供修复建议
 */

const fs = require('fs');
const path = require('path');

/**
 * 常见错误模式及修复建议
 */
const errorPatterns = [
  {
    pattern: /Unable to find role="([^"]+)"/,
    category: '元素未找到',
    getMessage: (match) => ({
      title: `找不到 role="${match[1]}" 的元素`,
      suggestions: [
        `1. 检查组件是否正确渲染 - 添加 screen.debug() 调试`,
        `2. 检查该元素是否有正确的 role 属性`,
        `3. 尝试使用 data-testid 替代: getByTestId('xxx')`,
        `4. 检查是否异步加载 - 使用 await findByRole()`,
        `示例: await screen.findByRole('${match[1]}')`
      ]
    })
  },
  {
    pattern: /Expected number of calls: (\d+)\s+Received number of calls: (\d+)/,
    category: 'Mock 未调用',
    getMessage: (match) => ({
      title: `Mock 函数未被调用 (期望 ${match[1]} 次，实际 ${match[2]} 次)`,
      suggestions: [
        '1. 检查 mock 是否正确传入 props',
        '2. 检查事件是否正确触发',
        '3. 检查回调是否在正确的条件下被调用',
        '4. 使用 console.log(mockFn.mock.calls) 调试',
        '示例: fireEvent.click(screen.getByRole("button"))'
      ]
    })
  },
  {
    pattern: /Timeout - Async callback was not invoked/,
    category: '异步超时',
    getMessage: () => ({
      title: '异步操作超时',
      suggestions: [
        '1. 使用 async/await 包装异步操作',
        '2. 使用 waitFor 等待状态变化',
        '3. 使用 findBy* 查询替代 getBy* (自带等待)',
        '4. 检查是否忘记 await',
        '示例: await waitFor(() => expect(screen.getByText("ok")).toBeInTheDocument())'
      ]
    })
  },
  {
    pattern: /received value must be an HTML element or an alias/,
    category: '查询方法错误',
    getMessage: () => ({
      title: '查询方法使用错误',
      suggestions: [
        '1. getBy* 返回单个元素，未找到会抛错',
        '2. findBy* 返回 Promise，适合异步',
        '3. queryBy* 返回单个元素或 null，不抛错',
        '4. getAllBy* 返回数组',
        '推荐: 使用 findByRole 或 findByText'
      ]
    })
  },
  {
    pattern: /Unable to find an accessible element with the role/,
    category: '多元素匹配',
    getMessage: () => ({
      title: '找到多个匹配元素',
      suggestions: [
        '1. 使用 getAllBy* 获取所有匹配元素',
        '2. 添加 name/text 选项精确匹配',
        '3. 使用更具体的选择器',
        '示例: screen.getByRole("button", { name: "提交" })'
      ]
    })
  },
  {
    pattern: /not wrapped in act/,
    category: '状态更新未等待',
    getMessage: () => ({
      title: '状态更新未正确等待',
      suggestions: [
        '1. 异步状态更新需要包裹在 waitFor 中',
        '2. 或使用 findBy* 查询 (自带 act)',
        '3. 避免在 render 后立即断言',
        '示例: await waitFor(() => { expect(screen.getByText("new")).toBeInTheDocument() })'
      ]
    })
  },
  {
    pattern: /Cannot find module/,
    category: '模块未找到',
    getMessage: (match) => ({
      title: `找不到模块: ${match[1]}`,
      suggestions: [
        '1. 检查模块路径是否正确',
        '2. 检查模块是否已安装',
        '3. 检查 jest.config.js 的 moduleNameMapper',
        '4. 使用 jest.mock() 模拟模块'
      ]
    })
  },
  {
    pattern: /received must be a HTMLElement/,
    category: '元素不存在',
    getMessage: () => ({
      title: '查询返回了 null/undefined',
      suggestions: [
        '1. 使用 screen.debug() 查看当前 DOM',
        '2. 检查组件是否正确渲染',
        '3. 使用 queryBy* 代替 getBy* 避免抛错',
        '4. 检查元素是否条件渲染'
      ]
    })
  }
];

/**
 * Playwright 特定错误
 */
const playwrightPatterns = [
  {
    pattern: /Error:.*locator.*not found/,
    category: 'Locator 未找到',
    getMessage: () => ({
      title: 'Playwright Locator 未找到',
      suggestions: [
        '1. 检查页面是否正确加载',
        '2. 使用 page.waitForSelector() 等待元素',
        '3. 检查选择器是否正确',
        '4. 使用 getByRole/getByText 等语义化定位器',
        '示例: await page.getByRole("button", { name: "Submit" }).click()'
      ]
    })
  },
  {
    pattern: /net::ERR_CONNECTION_REFUSED/,
    category: '网络错误',
    getMessage: () => ({
      title: '网络连接被拒绝',
      suggestions: [
        '1. 检查开发服务器是否启动',
        '2. 检查端口是否正确',
        '3. 使用 page.route() 模拟 API 响应',
        '4. 确保 beforeAll 中启动了服务'
      ]
    })
  },
  {
    pattern: /Error:.*timeout.*exceeded/,
    category: '操作超时',
    getMessage: () => ({
      title: 'Playwright 操作超时',
      suggestions: [
        '1. 增加超时时间: { timeout: 30000 }',
        '2. 使用 waitForSelector 等待元素出现',
        '3. 检查网络请求是否卡住',
        '4. 使用 route.fulfill 模拟响应'
      ]
    })
  }
];

/**
 * Cypress 特定错误
 */
const cypressPatterns = [
  {
    pattern: /CypressError.*timed out/,
    category: 'Cypress 超时',
    getMessage: () => ({
      title: 'Cypress 命令超时',
      suggestions: [
        '1. 使用 cy.wait() 等待指定时间',
        '2. 使用 cy.get().should() 等待断言通过',
        '3. 增加默认超时: { timeout: 10000 }',
        '4. 检查元素是否确实存在'
      ]
    })
  },
  {
    pattern: /CypressError.*element could not be found/,
    category: '元素未找到',
    getMessage: () => ({
      title: 'Cypress 元素未找到',
      suggestions: [
        '1. 使用 cy.get() 配合重试机制',
        '2. 添加 data-cy 属性标识元素',
        '3. 检查元素是否在 iframe 中',
        '4. 使用 cy.contains() 文本搜索'
      ]
    })
  }
];

/**
 * Vitest 特定错误
 */
const vitestPatterns = [
  {
    pattern: /Cannot read properties of undefined/,
    category: 'Vitest undefined 错误',
    getMessage: () => ({
      title: '访问了 undefined 的属性',
      suggestions: [
        '1. 检查 vi.fn() 是否正确导入',
        '2. 检查 vi.mock() 是否在正确位置',
        '3. 确保 mock 模块路径正确',
        '4. 使用 vi.resetAllMocks() 重置'
      ]
    })
  },
  {
    pattern: /vi\.fn is not a function/,
    category: 'Vitest API 错误',
    getMessage: () => ({
      title: 'vi.fn 不是函数',
      suggestions: [
        '1. 确保从 vitest 导入: import { vi } from "vitest"',
        '2. 检查 vitest 版本是否兼容',
        '3. 使用 vi.hoisted() 替代 jest.mock'
      ]
    })
  }
];

/**
 * 分析测试输出并提供修复建议
 */
function analyzeTestOutput(output) {
  const allPatterns = [...errorPatterns, ...playwrightPatterns, ...cypressPatterns, ...vitestPatterns];
  const results = [];

  for (const errorType of allPatterns) {
    const match = output.match(errorType.pattern);
    if (match) {
      const message = errorType.getMessage(match);
      results.push({
        category: errorType.category,
        ...message
      });
    }
  }

  if (results.length === 0) {
    return [{
      title: '未知错误',
      suggestions: [
        '1. 查看完整错误堆栈',
        '2. 使用 screen.debug() 调试',
        '3. 检查测试框架版本兼容性',
        '4. 搜索具体错误信息'
      ]
    }];
  }

  return results;
}

/**
 * 生成修复代码示例
 */
function generateFixCode(errorType, framework = 'jest') {
  const fixes = {
    '元素未找到': {
      jest: `// 使用 findBy 等待异步渲染
const element = await screen.findByRole('button');
expect(element).toBeInTheDocument();`,
      playwright: `// 等待元素出现
await page.waitForSelector('[data-testid="button"]');
await expect(page.locator('[data-testid="button"]')).toBeVisible();`,
      cypress: `// 使用 should 等待元素出现
cy.get('[data-testid="button"]').should('be.visible');
cy.contains('Submit').click();`,
      vitest: `// 使用 find 等待异步渲染
const element = await screen.findByRole('button');
expect(element).toBeInTheDocument();`
    },
    'Mock 未调用': {
      jest: `// 确保 mock 正确传入并触发
const mockFn = jest.fn();
render(<Component onSubmit={mockFn} />);

fireEvent.click(screen.getByRole('button'));
expect(mockFn).toHaveBeenCalled();`,
      playwright: `// 使用 route 模拟 API
await page.route('/api/data', route => {
  route.fulfill({ status: 200, body: '{}' });
});`,
      cypress: `// 使用 cy.intercept 模拟 API
cy.intercept('GET', '/api/data', { fixture: 'data.json' }).as('getData');
cy.wait('@getData');`,
      vitest: `// 确保 mock 正确传入并触发
const mockFn = vi.fn();
render(<Component onSubmit={mockFn} />);

fireEvent.click(screen.getByRole('button'));
expect(mockFn).toHaveBeenCalled();`
    },
    '异步超时': {
      jest: `// 使用 async/await 和 waitFor
it('should load data', async () => {
  render(<Component />);
  
  await waitFor(() => {
    expect(screen.getByText('loaded')).toBeInTheDocument();
  });
});`,
      playwright: `// 使用自动等待
await expect(page.getByText('loaded')).toBeVisible({ timeout: 10000 });`,
      cypress: `// 使用 should 等待
cy.get('[data-testid="loaded"]').should('be.visible');
cy.contains('loaded').should('exist');`,
      vitest: `// 使用 waitFor 或 find
it('should load data', async () => {
  render(<Component />);
  
  await waitFor(() => {
    expect(screen.getByText('loaded')).toBeInTheDocument();
  });
});`
    }
  };

  return fixes[errorType]?.[framework] || '// 查看上方建议手动修复';
}

/**
 * 分析测试文件并给出改进建议
 */
function analyzeTestFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return { error: '文件不存在' };
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const issues = [];

  // 检查常见代码问题
  if (/getBy.*\(.*\)(?!\.|;)/.test(content) && !/await.*getBy/.test(content)) {
    issues.push({
      severity: 'warning',
      title: '同步查询可能失败',
      message: 'getBy* 是同步的，建议改用 findBy* 或添加 await',
      location: '使用 getBy 的地方'
    });
  }

  if (/setTimeout/.test(content)) {
    issues.push({
      severity: 'error',
      title: '使用硬编码等待',
      message: '避免使用 setTimeout，应使用 waitFor 或 findBy',
      location: '包含 setTimeout 的代码'
    });
  }

  if (!/beforeEach/.test(content) && content.includes('jest.fn') || content.includes('vi.fn')) {
    issues.push({
      severity: 'warning',
      title: '缺少测试清理',
      message: '建议添加 beforeEach 清理 mock',
      location: '测试文件级别'
    });
  }

  if (!/cleanup|render.*\)/.test(content.split('describe')[1] || '')) {
    issues.push({
      severity: 'info',
      title: '缺少清理函数',
      message: '建议在测试后调用 cleanup()',
      location: 'afterEach 或文件级别'
    });
  }

  return {
    file: filePath,
    issues,
    summary: {
      errors: issues.filter(i => i.severity === 'error').length,
      warnings: issues.filter(i => i.severity === 'warning').length,
      info: issues.filter(i => i.severity === 'info').length
    }
  };
}

/**
 * 打印分析报告
 */
function printFixReport(output, framework = 'jest') {
  console.log('\n========================================');
  console.log('测试修复建议报告');
  console.log('========================================\n');

  const results = analyzeTestOutput(output);

  results.forEach((result, index) => {
    console.log(`[${index + 1}] ${result.title}`);
    console.log(`类别: ${result.category}\n`);
    console.log('建议:');
    result.suggestions.forEach(s => console.log(`  ${s}`));
    console.log('\n修复代码示例:');
    console.log('```' + (framework === 'jest' ? 'javascript' : 'typescript'));
    console.log(generateFixCode(result.category, framework));
    console.log('```\n');
  });
}

function printAnalysisReport(result) {
  console.log('\n========================================');
  console.log(`测试代码分析: ${result.file}`);
  console.log('========================================\n');

  if (result.error) {
    console.log(`错误: ${result.error}`);
    return;
  }

  console.log(`发现问题: ${result.summary.errors} 个错误, ${result.summary.warnings} 个警告, ${result.summary.info} 个提示\n`);

  result.issues.forEach(issue => {
    const icon = issue.severity === 'error' ? '❌' : issue.severity === 'warning' ? '⚠️' : 'ℹ️';
    console.log(`${icon} ${issue.title}`);
    console.log(`   ${issue.message}`);
    console.log(`   位置: ${issue.location}\n`);
  });
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const mode = args[0];

  if (mode === '--fix') {
    const errorOutput = args.slice(1).join(' ');
    const framework = args.find(a => a.startsWith('--framework='))?.split('=')[1] || 'jest';

    if (!errorOutput) {
      console.log('用法: node fix-test.js --fix "<错误信息>" [--framework=jest|vitest|playwright|cypress]');
      console.log('示例: node fix-test.js --fix "Unable to find role=button"');
      console.log('       node fix-test.js --fix "timeout exceeded" --framework=playwright');
      process.exit(1);
    }

    printFixReport(errorOutput, framework);
  } else if (mode === '--analyze') {
    const filePath = args[1];

    if (!filePath) {
      console.log('用法: node fix-test.js --analyze <测试文件路径>');
      process.exit(1);
    }

    const result = analyzeTestFile(filePath);
    printAnalysisReport(result);
  } else {
    console.log('用法:');
    console.log('  node fix-test.js --fix "<错误信息>" [--framework=jest|vitest|playwright|cypress]');
    console.log('  node fix-test.js --analyze <测试文件路径>');
    console.log('\n示例:');
    console.log('  node fix-test.js --fix "Unable to find role=button"');
    console.log('  node fix-test.js --fix "timeout error" --framework=playwright');
    console.log('  node fix-test.js --fix "CypressError" --framework=cypress');
    console.log('  node fix-test.js --analyze ./src/components/Button.test.jsx');
    process.exit(1);
  }
}

module.exports = {
  analyzeTestOutput,
  generateFixCode,
  analyzeTestFile,
  errorPatterns,
  playwrightPatterns
};
