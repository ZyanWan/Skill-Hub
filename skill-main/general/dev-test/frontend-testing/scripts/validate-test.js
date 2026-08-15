/**
 * 测试代码验证脚本
 * 验证生成的测试代码是否符合规范
 * 支持 Jest、Vitest、Playwright、Cypress 等测试框架
 */

const fs = require('fs');
const path = require('path');

/**
 * 检测测试框架类型
 */
function detectTestFramework(content, filePath) {
  const ext = path.extname(filePath);
  
  if (content.includes('playwright') || content.includes("@playwright/test")) return 'playwright';
  if (content.includes('cy.') || content.includes('cypress')) return 'cypress';
  if (content.includes("from 'vitest'") || content.includes('vi.fn') || content.includes('vi.mock')) return 'vitest';
  if (content.includes('jest.fn') || content.includes('jest.mock') || content.includes('@testing-library')) return 'jest';
  
  if (ext === '.cy.js' || ext === '.cy.ts') return 'cypress';
  
  return 'unknown';
}

/**
 * 验证规则定义
 */
const rules = {
  hasDataTestId: {
    id: 'R001',
    name: '选择器稳定性',
    check: (content, framework) => {
      const patterns = {
        playwright: /getByTestId|getByRole|getByText|data-testid/,
        cypress: /data-testid|cy\.get\(['"]\[data-testid/,
        jest: /getByTestId|findByTestId|data-testid/,
        vitest: /getByTestId|findByTestId|data-testid/
      };
      const pattern = patterns[framework] || patterns.jest;
      const passed = pattern.test(content);
      return {
        passed,
        message: passed ? '✅ 使用了稳定选择器' : '⚠️ 建议使用 data-testid 或语义化选择器'
      };
    }
  },

  hasBeforeEach: {
    id: 'R002',
    name: '测试清理',
    check: (content, framework) => {
      const patterns = /beforeEach|beforeAll|beforeEach\(async/;
      const passed = patterns.test(content);
      return {
        passed,
        message: passed ? '✅ 包含测试清理逻辑' : '⚠️ 建议添加 beforeEach 清理'
      };
    }
  },

  hasBoundaryTests: {
    id: 'R003',
    name: '边界条件',
    check: (content) => {
      const passed = /null|undefined|empty|空|边界|boundary/i.test(content);
      return {
        passed,
        message: passed ? '✅ 包含边界条件测试' : '⚠️ 建议添加边界条件测试'
      };
    }
  },

  hasAsyncHandling: {
    id: 'R004',
    name: '异步处理',
    check: (content, framework) => {
      const hasAsyncFn = /it\([^,]+,\s*async\s+\(|it\([^,]+,\s*\(\s*\)\s*=>\s*async|test\([^,]+,\s*async/;
      const hasWaitFor = /waitFor|findBy|async|await|waitForSelector|waitForResponse/;
      const hasBadWait = /setTimeout|waitForTimeout|wait\(\d+\)|sleep\(\d+\)/;
      
      const needsAsync = /fetch|axios|\.then\(|await|async function/.test(content);
      
      if (needsAsync && !hasAsyncFn.test(content) && framework !== 'playwright') {
        return { passed: false, message: '⚠️ 存在异步操作但未使用 async 测试函数' };
      }
      if (hasBadWait) {
        return { passed: false, message: '❌ 避免使用硬编码等待' };
      }
      if (hasWaitFor || framework === 'playwright') {
        return { passed: true, message: '✅ 正确处理异步操作' };
      }
      return { passed: true, message: 'ℹ️ 无异步操作' };
    }
  },

  hasMock: {
    id: 'R005',
    name: 'Mock 使用',
    check: (content, framework) => {
      const patterns = {
        jest: /jest\.fn|jest\.mock|jest\.spyOn/,
        vitest: /vi\.fn|vi\.mock|vi\.spyOn/,
        playwright: /route\.fulfill|route\.abort|mock/,
        cypress: /cy\.intercept|cy\.stub|cy\.spy|cy\.mock/
      };
      const pattern = patterns[framework] || patterns.jest;
      const hasMock = pattern.test(content);
      const hasCleanup = /mockClear|mockReset|clearAllMocks|vi\.clearAllMocks/.test(content);
      return {
        passed: true,
        message: hasMock 
          ? (hasCleanup ? '✅ 使用了 Mock 并正确清理' : '⚠️ 建议在 beforeEach 中清理 mock')
          : 'ℹ️ 未使用 Mock'
      };
    }
  },

  hasDescribeGrouping: {
    id: 'R006',
    name: '测试分组',
    check: (content, framework) => {
      const patterns = framework === 'playwright' 
        ? /test\.describe|describe\(/ 
        : /describe\(/;
      const count = (content.match(patterns) || []).length;
      return {
        passed: count > 0,
        message: count > 0 ? `✅ 使用了 ${count} 个 describe 分组` : '⚠️ 建议使用 describe 分组'
      };
    }
  },

  hasGoodNaming: {
    id: 'R007',
    name: '命名规范',
    check: (content) => {
      const goodNaming = /should_|when_|it\(['"]should|it\(['"]应该|test\(['"]应该/;
      const badNaming = /it\(['"]test\d|it\(['"]testMethod/;
      
      if (goodNaming.test(content) && !badNaming.test(content)) {
        return { passed: true, message: '✅ 测试命名规范' };
      }
      if (badNaming.test(content)) {
        return { passed: false, message: '❌ 命名不规范，避免 test1、testMethod' };
      }
      return { passed: false, message: '⚠️ 建议使用 should_xxx_when_xxx 格式' };
    }
  },

  hasAssertions: {
    id: 'R008',
    name: '断言存在',
    check: (content, framework) => {
      const patterns = {
        playwright: /expect\(|\.toBe\(|\.toContain\(|\.toHaveText/,
        cypress: /\.should\(|expect\(|\.and\(/,
        jest: /expect\(/,
        vitest: /expect\(/
      };
      const pattern = patterns[framework] || patterns.jest;
      const count = (content.match(pattern) || []).length;
      return {
        passed: count > 0,
        message: count > 0 ? `✅ 包含 ${count} 个断言` : '❌ 缺少断言'
      };
    }
  },

  noForbiddenPatterns: {
    id: 'R009',
    name: '禁止模式',
    check: (content) => {
      const forbidden = [
        { pattern: /waitForTimeout/, msg: '禁止 waitForTimeout' },
        { pattern: /expect\(true\)\.toBe\(true\)/, msg: '禁止永真断言' },
        { pattern: /\.only\(/, msg: '禁止 .only()' },
        { pattern: /\.skip\(/, msg: '禁止 .skip()' }
      ];
      
      const violations = forbidden.filter(f => f.pattern.test(content));
      return {
        passed: violations.length === 0,
        message: violations.length === 0 
          ? '✅ 无禁止模式' 
          : `❌ 发现: ${violations.map(v => v.msg).join(', ')}`
      };
    }
  },

  noHallucinatedAPIs: {
    id: 'R010',
    name: '防幻觉API检查',
    check: (content, framework) => {
      const hallucinatedPatterns = [
        { pattern: /getByDataTestId/, msg: 'getByDataTestId 不存在，应为 getByTestId' },
        { pattern: /findByDataTestId/, msg: 'findByDataTestId 不存在，应为 findByTestId' },
        { pattern: /queryByDataTestId/, msg: 'queryByDataTestId 不存在，应为 queryByTestId' },
        { pattern: /screen\.getBy\(/, msg: 'getBy 不存在，需指定类型如 getByRole' },
        { pattern: /wrapper\.find\(/, msg: 'Vue Test Utils 2.x 不支持 find，使用 findComponent' },
        { pattern: /page\.locator\(['"]button:contains/, msg: 'Playwright 不支持 :contains 选择器' }
      ];
      
      const violations = hallucinatedPatterns.filter(f => f.pattern.test(content));
      return {
        passed: violations.length === 0,
        message: violations.length === 0 
          ? '✅ 无幻觉API' 
          : `❌ 发现幻觉API: ${violations.map(v => v.msg).join('; ')}`
      };
    }
  },

  hasCorrectImports: {
    id: 'R011',
    name: '导入语句检查',
    check: (content, framework) => {
      const issues = [];
      
      if (framework === 'jest' || framework === 'vitest') {
        if (content.includes('toBeInTheDocument()') && !content.includes('@testing-library/jest-dom')) {
          if (!content.includes('import ') && !content.includes('require(')) {
            issues.push('使用 toBeInTheDocument 需要配置 jest-dom');
          }
        }
      }
      
      if (framework === 'vitest') {
        if (content.includes('jest.fn') && !content.includes('vi.fn')) {
          issues.push('Vitest 项目建议使用 vi.fn 替代 jest.fn');
        }
        if (content.includes('jest.mock') && !content.includes('vi.mock')) {
          issues.push('Vitest 项目建议使用 vi.mock 替代 jest.mock');
        }
      }
      
      return {
        passed: issues.length === 0,
        message: issues.length === 0 
          ? '✅ 导入语句正确' 
          : `⚠️ ${issues.join('; ')}`
      };
    }
  },

  hasValidAssertions: {
    id: 'R012',
    name: '断言有效性',
    check: (content) => {
      const invalidPatterns = [
        { pattern: /expect\([^)]*\)\.toBe\(\s*true\s*\)/, msg: '永真断言风险' },
        { pattern: /expect\([^)]*\)\.toBeTruthy\(\s*\)/, msg: '过于宽松的断言' },
        { pattern: /expect\([^)]*\)\.toBeDefined\(\s*\)/, msg: '过于宽松的断言' }
      ];
      
      const hasSpecificAssertion = /toBe\([^true]|toEqual\(|toStrictEqual\(|toContain\(|toMatch\(|toThrow\(/.test(content);
      const hasInvalid = invalidPatterns.filter(f => f.pattern.test(content));
      
      if (hasInvalid.length > 0 && !hasSpecificAssertion) {
        return {
          passed: false,
          message: `⚠️ 断言可能过于宽松: ${hasInvalid.map(v => v.msg).join(', ')}`
        };
      }
      
      return {
        passed: true,
        message: '✅ 断言有效性检查通过'
      };
    }
  }
};

/**
 * 验证测试文件
 */
function validateTestFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return { file: filePath, error: '文件不存在' };
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const framework = detectTestFramework(content, filePath);
  const results = [];

  for (const [key, rule] of Object.entries(rules)) {
    const result = rule.check(content, framework);
    results.push({ id: rule.id, name: rule.name, ...result });
  }

  const passedCount = results.filter(r => r.passed).length;
  const totalCount = results.length;
  const score = Math.round((passedCount / totalCount) * 100);

  return {
    file: filePath,
    framework,
    score,
    passedCount,
    totalCount,
    results,
    summary: {
      passed: results.filter(r => r.passed).map(r => r.name),
      warnings: results.filter(r => !r.passed && r.message.includes('⚠️')).map(r => ({ name: r.name, message: r.message })),
      errors: results.filter(r => !r.passed && r.message.includes('❌')).map(r => ({ name: r.name, message: r.message }))
    }
  };
}

/**
 * 打印验证报告
 */
function printReport(result) {
  console.log('\n========================================');
  console.log(`测试文件验证报告: ${result.file}`);
  console.log(`检测到框架: ${result.framework}`);
  console.log(`得分: ${result.score}% (${result.passedCount}/${result.totalCount})`);
  console.log('========================================\n');

  console.log('详细结果:');
  result.results.forEach(r => {
    console.log(`  [${r.id}] ${r.name}: ${r.message}`);
  });

  console.log('\n摘要:');
  console.log(`  ✅ 通过: ${result.summary.passed.length} 项`);
  if (result.summary.warnings.length > 0) {
    console.log(`  ⚠️ 警告: ${result.summary.warnings.length} 项`);
    result.summary.warnings.forEach(w => console.log(`     - ${w.name}: ${w.message}`));
  }
  if (result.summary.errors.length > 0) {
    console.log(`  ❌ 错误: ${result.summary.errors.length} 项`);
    result.summary.errors.forEach(e => console.log(`     - ${e.name}: ${e.message}`));
  }
}

if (require.main === module) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.log('用法: node validate-test.js <测试文件路径>');
    console.log('\n支持: Jest, Vitest, Playwright, Cypress');
    process.exit(1);
  }

  const result = validateTestFile(filePath);
  if (result.error) {
    console.log(`错误: ${result.error}`);
    process.exit(1);
  }
  
  printReport(result);
  process.exit(result.score >= 70 ? 0 : 1);
}

module.exports = { validateTestFile, detectTestFramework, rules, printReport };
