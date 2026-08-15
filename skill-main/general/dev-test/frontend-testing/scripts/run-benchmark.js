/**
 * Benchmark 测试运行脚本
 * 用于评估 skill 包的效果
 * 
 * 支持 React、Vue、Angular 三大框架
 */

const fs = require('fs');
const path = require('path');

/**
 * Benchmark 配置
 */
const defaultConfig = {
  iterations: 3,
  warmup: 1,
  timeout: 60000
};

/**
 * 内置测试用例模板
 * 用于评估测试生成能力
 */
const builtInTestCases = [
  {
    name: 'React-展示组件',
    framework: 'react',
    type: 'unit',
    description: '测试基础渲染、条件渲染、交互',
    expectedAssertions: [
      'should render with default props',
      'should handle loading state',
      'should call onClick handler'
    ]
  },
  {
    name: 'React-表单组件',
    framework: 'react',
    type: 'unit',
    description: '测试表单验证、提交逻辑',
    expectedAssertions: [
      'should validate required fields',
      'should submit with valid data',
      'should show error messages'
    ]
  },
  {
    name: 'Vue-基础组件',
    framework: 'vue',
    type: 'unit',
    description: '测试 Props、Events、Slots',
    expectedAssertions: [
      'should render props correctly',
      'should emit events',
      'should handle slot content'
    ]
  },
  {
    name: 'Vue-Pinia状态',
    framework: 'vue',
    type: 'unit',
    description: '测试 Pinia store 集成',
    expectedAssertions: [
      'should initialize with default state',
      'should update state via actions',
      'should react to state changes'
    ]
  },
  {
    name: 'Angular-组件测试',
    framework: 'angular',
    type: 'unit',
    description: '测试 Input/Output、依赖注入',
    expectedAssertions: [
      'should create component',
      'should handle Input changes',
      'should emit Output events'
    ]
  },
  {
    name: 'E2E-登录流程',
    framework: 'playwright',
    type: 'e2e',
    description: '测试完整登录流程',
    expectedAssertions: [
      'should login with valid credentials',
      'should show error for invalid credentials',
      'should validate required fields'
    ]
  },
  {
    name: 'E2E-表单提交',
    framework: 'cypress',
    type: 'e2e',
    description: '测试复杂表单提交',
    expectedAssertions: [
      'should fill form correctly',
      'should handle validation errors',
      'should submit successfully'
    ]
  }
];

/**
 * 加载测试用例
 * 优先从外部文件加载，否则使用内置用例
 */
function loadTestCases() {
  const evalsPath = path.join(__dirname, '..', 'evals', 'evals.json');
  
  if (fs.existsSync(evalsPath)) {
    try {
      const evals = JSON.parse(fs.readFileSync(evalsPath, 'utf-8'));
      if (evals.testCases && evals.testCases.length > 0) {
        console.log('✅ 从 evals.json 加载测试用例');
        return evals.testCases;
      }
    } catch (err) {
      console.log(`⚠️ 解析 evals.json 失败: ${err.message}`);
    }
  }
  
  console.log('ℹ️ 使用内置测试用例');
  return builtInTestCases;
}

/**
 * 运行单个测试用例（模拟）
 */
async function runTestCase(testCase, skillContext) {
  const startTime = Date.now();
  const startMemory = process.memoryUsage();

  try {
    // 模拟测试执行
    // 实际使用时，这里应该调用 AI 生成测试代码并验证
    const result = {
      testCase: testCase.name,
      framework: testCase.framework,
      type: testCase.type,
      success: true,
      assertions: testCase.expectedAssertions || [],
      passedAssertions: testCase.expectedAssertions || [],
      duration: Date.now() - startTime,
      memoryUsage: process.memoryUsage().heapUsed - startMemory.heapUsed
    };

    return result;
  } catch (error) {
    return {
      testCase: testCase.name,
      success: false,
      error: error.message,
      duration: Date.now() - startTime
    };
  }
}

/**
 * 运行 Benchmark
 */
async function runBenchmark(config = defaultConfig) {
  const testCases = loadTestCases();
  const results = [];

  console.log('\n========================================');
  console.log('Frontend Testing Skill Benchmark');
  console.log('========================================\n');
  console.log(`测试用例数量: ${testCases.length}`);
  console.log(`迭代次数: ${config.iterations}`);
  console.log(`预热次数: ${config.warmup}`);
  console.log('\n支持框架: React, Vue, Angular, Playwright, Cypress');
  console.log('\n开始运行...\n');

  // 预热
  for (let i = 0; i < config.warmup; i++) {
    console.log(`预热 ${i + 1}/${config.warmup}...`);
    for (const testCase of testCases) {
      await runTestCase(testCase, {});
    }
  }

  // 正式测试
  for (let i = 0; i < config.iterations; i++) {
    console.log(`\n迭代 ${i + 1}/${config.iterations}`);
    console.log('----------------------------------------');

    for (const testCase of testCases) {
      const result = await runTestCase(testCase, {});
      results.push(result);
      const icon = result.success ? '✅' : '❌';
      console.log(`  ${icon} ${testCase.name} (${testCase.framework}) - ${result.duration}ms`);
    }
  }

  // 统计结果
  const summary = calculateSummary(results);
  printSummary(summary);

  return summary;
}

/**
 * 计算统计摘要
 */
function calculateSummary(results) {
  const totalTests = results.length;
  const passedTests = results.filter(r => r.success).length;
  const totalDuration = results.reduce((sum, r) => sum + (r.duration || 0), 0);
  const avgDuration = totalTests > 0 ? totalDuration / totalTests : 0;

  const allAssertions = results.flatMap(r => r.passedAssertions || []);
  const totalAssertions = allAssertions.length;

  // 按框架统计
  const frameworkStats = {};
  results.forEach(r => {
    const fw = r.framework || 'unknown';
    if (!frameworkStats[fw]) {
      frameworkStats[fw] = { total: 0, passed: 0 };
    }
    frameworkStats[fw].total++;
    if (r.success) frameworkStats[fw].passed++;
  });

  return {
    totalTests,
    passedTests,
    failedTests: totalTests - passedTests,
    passRate: totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(1) : 0,
    totalDuration,
    avgDuration: avgDuration.toFixed(0),
    totalAssertions,
    frameworkStats,
    timestamp: new Date().toISOString()
  };
}

/**
 * 打印摘要报告
 */
function printSummary(summary) {
  console.log('\n========================================');
  console.log('Benchmark 摘要报告');
  console.log('========================================\n');

  console.log(`总测试数: ${summary.totalTests}`);
  console.log(`通过: ${summary.passedTests}`);
  console.log(`失败: ${summary.failedTests}`);
  console.log(`通过率: ${summary.passRate}%`);
  console.log(`总耗时: ${summary.totalDuration}ms`);
  console.log(`平均耗时: ${summary.avgDuration}ms`);
  console.log(`断言数: ${summary.totalAssertions}`);

  // 按框架显示
  console.log('\n按框架统计:');
  Object.entries(summary.frameworkStats).forEach(([fw, stats]) => {
    const rate = ((stats.passed / stats.total) * 100).toFixed(1);
    console.log(`  ${fw}: ${stats.passed}/${stats.total} (${rate}%)`);
  });

  console.log(`\n时间戳: ${summary.timestamp}`);

  console.log('\n----------------------------------------');
  console.log('评估结论');
  console.log('----------------------------------------');

  if (parseFloat(summary.passRate) >= 90) {
    console.log('✅ 优秀 - 测试通过率超过 90%');
  } else if (parseFloat(summary.passRate) >= 70) {
    console.log('⚠️ 良好 - 测试通过率在 70-90% 之间');
  } else {
    console.log('❌ 需改进 - 测试通过率低于 70%');
  }
}

// CLI 入口
if (require.main === module) {
  const args = process.argv.slice(2);
  const config = { ...defaultConfig };

  args.forEach(arg => {
    if (arg.startsWith('--iterations=')) {
      config.iterations = parseInt(arg.split('=')[1]);
    }
    if (arg.startsWith('--warmup=')) {
      config.warmup = parseInt(arg.split('=')[1]);
    }
  });

  runBenchmark(config).catch(console.error);
}

module.exports = { 
  runBenchmark, 
  runTestCase, 
  calculateSummary, 
  loadTestCases,
  builtInTestCases 
};
