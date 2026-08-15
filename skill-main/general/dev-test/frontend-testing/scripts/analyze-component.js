/**
 * 组件结构分析脚本
 * 用于分析前端组件的结构，提取测试所需的关键信息
 * 支持 React、Vue、Angular 三大框架
 */

const fs = require('fs');
const path = require('path');

/**
 * 安全读取文件
 */
function safeReadFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return { error: `文件不存在: ${filePath}` };
    }
    return { content: fs.readFileSync(filePath, 'utf-8') };
  } catch (err) {
    return { error: `读取文件失败: ${err.message}` };
  }
}

/**
 * 分析 React 组件
 */
function analyzeReactComponent(content) {
  const result = {
    type: 'react',
    props: [],
    state: [],
    events: [],
    effects: [],
    hooks: []
  };

  try {
    const funcPropsMatch = content.match(/(?:function|const)\s+\w+\s*(?:=\s*)?\(\s*\{([^}]*)\}\s*\)/);
    if (funcPropsMatch) {
      result.props = funcPropsMatch[1]
        .split(',')
        .map(p => p.trim().split(':')[0].trim().split('=')[0].trim())
        .filter(Boolean);
    }

    const stateMatches = content.matchAll(/(?:const|let)\s+\[(\w+)(?:,\s*(\w+))?\]\s*=\s*useState\s*(?:<[^>]*>)?\s*\(([^)]*)\)/g);
    for (const match of stateMatches) {
      result.state.push({
        name: match[1],
        setter: match[2] || `set${match[1].charAt(0).toUpperCase()}${match[1].slice(1)}`,
        initialValue: match[3].trim()
      });
    }

    const jsxEvents = content.matchAll(/on([A-Z]\w*)=\s*\{([^}]+)\}/g);
    for (const match of jsxEvents) {
      result.events.push({ name: `on${match[1]}`, handler: match[2].trim() });
    }

    const hookMatches = content.matchAll(/use(\w+)\s*(?:<[^>]*>)?\s*\(/g);
    for (const match of hookMatches) {
      const hookName = `use${match[1]}`;
      if (!result.hooks.includes(hookName)) {
        result.hooks.push(hookName);
      }
    }
  } catch (err) {
    result.parseError = err.message;
  }

  return result;
}

/**
 * 分析 Vue 组件
 */
function analyzeVueComponent(content) {
  const result = {
    type: 'vue',
    props: [],
    state: [],
    events: [],
    emits: []
  };

  try {
    const templateMatch = content.match(/<template>([\s\S]*?)<\/template>/);
    if (templateMatch) {
      const eventMatches = templateMatch[1].matchAll(/@(\w+)(?::\w+)?="([^"]+)"/g);
      for (const match of eventMatches) {
        result.events.push({ event: match[1], handler: match[2] });
      }
    }

    const scriptMatch = content.match(/<script[^>]*>([\s\S]*?)<\/script>/);
    if (scriptMatch) {
      const script = scriptMatch[1];

      const refMatches = script.matchAll(/(?:const|let)\s+(\w+)\s*=\s*(?:ref|reactive)\s*(?:<[^>]*>)?\s*\(([^)]*)\)/g);
      for (const match of refMatches) {
        result.state.push({ name: match[1], initialValue: match[2].trim() });
      }

      const propsMatch = script.match(/defineProps\s*<\s*([^>]+)\s*>/);
      if (propsMatch) {
        const propNames = propsMatch[1].matchAll(/(\w+)\s*[?:]/g);
        for (const match of propNames) {
          result.props.push(match[1]);
        }
      }

      const emitsMatch = script.match(/defineEmits\s*(?:<[^>]+>)?\s*\(\s*(?:\[([^\]]*)\]|\{([^}]*)\})/);
      if (emitsMatch) {
        const emitsStr = emitsMatch[1] || emitsMatch[2];
        if (emitsStr) {
          const emitNames = emitsStr.matchAll(/['"](\w+)['"]/g);
          for (const match of emitNames) {
            result.emits.push(match[1]);
          }
        }
      }
    }
  } catch (err) {
    result.parseError = err.message;
  }

  return result;
}

/**
 * 分析 Angular 组件
 */
function analyzeAngularComponent(content) {
  const result = {
    type: 'angular',
    selector: null,
    props: [],
    outputs: [],
    methods: []
  };

  try {
    const selectorMatch = content.match(/@Component\s*\(\s*\{[^}]*selector\s*:\s*['"]([^'"]+)['"]/);
    if (selectorMatch) {
      result.selector = selectorMatch[1];
    }

    const inputMatches = content.matchAll(/@Input\s*(?:\([^)]*\))?\s*(?:public\s+)?(\w+)/g);
    for (const match of inputMatches) {
      result.props.push(match[1]);
    }

    const outputMatches = content.matchAll(/@Output\s*(?:\([^)]*\))?\s*(?:public\s+)?(\w+)/g);
    for (const match of outputMatches) {
      result.outputs.push(match[1]);
    }
  } catch (err) {
    result.parseError = err.message;
  }

  return result;
}

/**
 * 检测组件类型
 */
function detectComponentType(filePath, content) {
  const ext = path.extname(filePath);
  
  if (ext === '.vue') return 'vue';
  if (ext === '.ts' && content.includes('@Component')) return 'angular';
  if (['.jsx', '.tsx', '.js'].includes(ext)) return 'react';
  
  if (content.includes('@Component')) return 'angular';
  if (content.includes('<template>') || content.includes('defineComponent')) return 'vue';
  if (content.includes('useState') || content.includes('useEffect')) return 'react';
  
  return 'unknown';
}

/**
 * 主分析函数
 */
function analyzeComponent(filePath) {
  const fileResult = safeReadFile(filePath);
  if (fileResult.error) {
    return { file: filePath, error: fileResult.error };
  }

  const content = fileResult.content;
  const componentType = detectComponentType(filePath, content);

  let result;
  switch (componentType) {
    case 'react':
      result = analyzeReactComponent(content);
      break;
    case 'vue':
      result = analyzeVueComponent(content);
      break;
    case 'angular':
      result = analyzeAngularComponent(content);
      break;
    default:
      result = { 
        type: 'unknown', 
        error: '不支持的文件类型',
        supportedTypes: ['.jsx', '.tsx', '.vue', '.ts (Angular)']
      };
  }

  return { file: filePath, ...result };
}

if (require.main === module) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.log('用法: node analyze-component.js <组件文件路径>');
    console.log('\n支持: React(.jsx,.tsx), Vue(.vue), Angular(.ts)');
    process.exit(1);
  }
  console.log(JSON.stringify(analyzeComponent(filePath), null, 2));
}

module.exports = { analyzeComponent, analyzeReactComponent, analyzeVueComponent, analyzeAngularComponent };
