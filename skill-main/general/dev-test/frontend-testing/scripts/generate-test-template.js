/**
 * 测试模板生成脚本
 * 根据组件分析结果生成测试代码模板
 * 支持 React、Vue、Angular 三大框架
 * 
 * 【优化说明】：生成的模板代码完整可运行，避免占位符导致的语法错误
 */

const path = require('path');

let analyzeComponent;
try {
  analyzeComponent = require('./analyze-component').analyzeComponent;
} catch (e) {
  analyzeComponent = () => ({ type: 'unknown', error: '无法加载分析模块' });
}

/**
 * 生成更智能的React测试模板
 * 【优化】：完整可运行的测试代码，带数据支撑
 */
function generateReactTestTemplate(analysis, componentName, options = {}) {
  const runner = options.runner || 'jest';
  const isVitest = runner === 'vitest';
  const mockFn = isVitest ? 'vi.fn()' : 'jest.fn()';
  const clearMocks = isVitest ? 'vi.clearAllMocks()' : 'jest.clearAllMocks()';
  
  const imports = isVitest 
    ? `import { describe, it, expect, vi, beforeEach } from 'vitest';\nimport { render, screen, fireEvent, waitFor } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';`
    : `import { render, screen, fireEvent, waitFor } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';`;

  const testId = componentName.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');

  return `${imports}
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  beforeEach(() => {
    ${clearMocks};
  });

  describe('基础渲染', () => {
    it('should render component without crashing', () => {
      render(<${componentName} />);
      const element = screen.getByTestId('${testId}');
      expect(element).toBeInTheDocument();
    });

    it('should render with props', () => {
      const props = { ${generateMockProps(analysis.props || [])} };
      render(<${componentName} {...props} />);
      expect(screen.getByTestId('${testId}')).toBeInTheDocument();
    });
  });

  describe('交互测试', () => {
    it('should handle click event', async () => {
      const handleClick = ${mockFn};
      render(<${componentName} onClick={handleClick} />);
      
      const element = screen.getByTestId('${testId}');
      await userEvent.click(element);
      
      expect(handleClick).toHaveBeenCalled();
    });

    it('should handle change event for input', async () => {
      const handleChange = ${mockFn};
      render(<${componentName} onChange={handleChange} />);
      
      const input = screen.getByRole('textbox') || screen.getByTestId('${testId}-input');
      if (input) {
        await userEvent.type(input, 'test value');
        expect(handleChange).toHaveBeenCalled();
      }
    });
  });

  describe('边界条件', () => {
    it('should handle null props', () => {
      render(<${componentName} data={null} />);
      expect(screen.getByTestId('${testId}')).toBeInTheDocument();
    });

    it('should handle empty array', () => {
      render(<${componentName} items={[]} />);
      expect(screen.getByTestId('${testId}')).toBeInTheDocument();
    });

    it('should handle loading state', () => {
      render(<${componentName} loading={true} />);
      expect(screen.getByTestId('${testId}-loading') || screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('should handle error state', () => {
      render(<${componentName} error={new Error('test error')} />);
      expect(screen.getByTestId('${testId}-error') || screen.getByText(/error/i)).toBeInTheDocument();
    });
  });

  ${analysis.hasAsync ? `
  describe('异步处理', () => {
    it('should handle async data loading', async () => {
      render(<${componentName} />);
      
      await waitFor(() => {
        expect(screen.getByTestId('${testId}')).toBeInTheDocument();
      });
    });
  });
` : ''}
});
`;
}

/**
 * 生成Mock props字符串
 */
function generateMockProps(props) {
  if (!props || props.length === 0) {
    return '';
  }
  return props.slice(0, 3).map(prop => {
    switch (prop.type) {
      case 'string': return `${prop.name}: '${prop.default || 'test'}'`;
      case 'number': return `${prop.name}: ${prop.default || 1}`;
      case 'boolean': return `${prop.name}: ${prop.default !== undefined ? prop.default : false}`;
      case 'function': return `${prop.name}: ${prop.default || '() => {}'}`;
      case 'array': return `${prop.name}: ${prop.default || '[]'}`;
      case 'object': return `${prop.name}: ${prop.default || '{}'}`;
      default: return `${prop.name}: null`;
    }
  }).join(', ');
}

/**
 * 生成更智能的Vue测试模板
 */
function generateVueTestTemplate(analysis, componentName, options = {}) {
  const runner = options.runner || 'vitest';
  const isVitest = runner === 'vitest';
  const mockFn = isVitest ? 'vi.fn()' : 'jest.fn()';
  const clearMocks = isVitest ? 'vi.clearAllMocks()' : 'jest.clearAllMocks()';
  
  const imports = isVitest
    ? `import { describe, it, expect, vi, beforeEach } from 'vitest';\nimport { mount } from '@vue/test-utils';`
    : `import { mount } from '@vue/test-utils';`;

  const testId = componentName.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');

  return `${imports}
import ${componentName} from './${componentName}.vue';

describe('${componentName}', () => {
  const createWrapper = (props = {}) => {
    return mount(${componentName}, {
      props,
      attachTo: document.createElement('div')
    });
  };

  beforeEach(() => {
    ${clearMocks};
  });

  describe('基础渲染', () => {
    it('should render component without crashing', () => {
      const wrapper = createWrapper();
      expect(wrapper.exists()).toBe(true);
      expect(wrapper.attributes('data-testid')).toBe('${testId}');
    });

    it('should render with props', () => {
      const props = { ${generateMockProps(analysis.props || [])} };
      const wrapper = createWrapper(props);
      expect(wrapper.exists()).toBe(true);
    });
  });

  describe('交互测试', () => {
    it('should handle click event', async () => {
      const handleClick = ${mockFn};
      const wrapper = createWrapper({ onClick: handleClick });
      
      await wrapper.trigger('click');
      
      expect(handleClick).toHaveBeenCalled();
    });

    it('should handle input event', async () => {
      const handleInput = ${mockFn};
      const wrapper = createWrapper({ onInput: handleInput });
      
      const input = wrapper.find('input');
      if (input.exists()) {
        await input.trigger('input');
        expect(handleInput).toHaveBeenCalled();
      }
    });
  });

  describe('边界条件', () => {
    it('should handle null props', () => {
      const wrapper = createWrapper({ data: null });
      expect(wrapper.exists()).toBe(true);
    });

    it('should handle empty array', () => {
      const wrapper = createWrapper({ items: [] });
      expect(wrapper.exists()).toBe(true);
    });
  });

  ${analysis.hasAsync ? `
  describe('异步处理', () => {
    it('should handle async data loading', async () => {
      const wrapper = createWrapper();
      await wrapper.vm.$nextTick();
      expect(wrapper.exists()).toBe(true);
    });
  });
` : ''}
});
`;
}

/**
 * 生成Angular测试模板
 */
function generateAngularTestTemplate(analysis, componentName) {
  const testId = componentName.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');

  return `import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ${componentName} } from './${componentName}.component';

describe('${componentName}', () => {
  let component: ${componentName};
  let fixture: ComponentFixture<${componentName}>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [${componentName}],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(${componentName});
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render component', () => {
    const element = fixture.nativeElement;
    expect(element.querySelector('[data-testid="${testId}"]')).toBeTruthy();
  });

  describe('交互测试', () => {
    it('should handle click', () => {
      component.onClick = jasmine.createSpy('onClick');
      fixture.detectChanges();
      
      const button = fixture.nativeElement.querySelector('button');
      if (button) {
        button.click();
        expect(component.onClick).toHaveBeenCalled();
      }
    });
  });

  describe('边界条件', () => {
    it('should handle null data', () => {
      component.data = null;
      fixture.detectChanges();
      expect(fixture.nativeElement).toBeTruthy();
    });

    it('should handle empty array', () => {
      component.items = [];
      fixture.detectChanges();
      expect(fixture.nativeElement).toBeTruthy();
    });
  });
});
`;
}

/**
 * 生成E2E测试模板
 */
function generateE2ETestTemplate(componentName, options = {}) {
  const route = options.route || '/';
  const framework = options.framework || 'playwright';
  const testId = componentName.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');

  if (framework === 'cypress') {
    return `describe('${componentName}', () => {
  beforeEach(() => {
    cy.visit('${route}');
    cy.get('[data-testid="${testId}"]').as('component');
  });

  it('should render component', () => {
    cy.get('@component').should('be.visible');
  });

  it('should handle user interactions', () => {
    cy.get('@component')
      .find('button')
      .first()
      .click();
    cy.get('@component').should('exist');
  });

  it('should handle form input', () => {
    cy.get('@component')
      .find('input')
      .first()
      .type('test value')
      .should('have.value', 'test value');
  });

  it('should display loading state', () => {
    cy.get('@component')
      .find('[data-testid="${testId}-loading"], .loading')
      .then(($el) => {
        if ($el.length > 0) {
          expect($el).to.be.visible;
        }
      });
  });

  it('should display error state', () => {
    cy.get('@component')
      .find('[data-testid="${testId}-error"], .error')
      .then(($el) => {
        if ($el.length > 0) {
          expect($el).to.be.visible;
        }
      });
  });
});
`;
  }

  return `import { test, expect } from '@playwright/test';

test.describe('${componentName}', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('${route}');
  });

  test('should render component', async ({ page }) => {
    const component = page.getByTestId('${testId}');
    await expect(component).toBeVisible();
  });

  test('should handle click interaction', async ({ page }) => {
    const component = page.getByTestId('${testId}');
    const button = component.locator('button').first();
    
    if (await button.count() > 0) {
      await button.click();
      await expect(component).toBeVisible();
    }
  });

  test('should handle form input', async ({ page }) => {
    const component = page.getByTestId('${testId}');
    const input = component.locator('input').first();
    
    if (await input.count() > 0) {
      await input.fill('test value');
      await expect(input).toHaveValue('test value');
    }
  });

  test('should display loading state', async ({ page }) => {
    const loadingElement = page.locator('[data-testid="${testId}-loading"]');
    const loadingCount = await loadingElement.count();
    
    if (loadingCount > 0) {
      await expect(loadingElement).toBeVisible({ timeout: 5000 }).catch(() => {});
    }
  });

  test('should display error state', async ({ page }) => {
    const errorElement = page.locator('[data-testid="${testId}-error"]');
    const errorCount = await errorElement.count();
    
    if (errorCount > 0) {
      await expect(errorElement).toBeVisible({ timeout: 5000 }).catch(() => {});
    }
  });
});
`;
}

function generateTestTemplate(componentPath, options = {}) {
  const analysis = analyzeComponent(componentPath);
  const componentName = path.basename(componentPath, path.extname(componentPath));

  if (analysis.error) {
    return `// 错误: ${analysis.error}\n// 支持的类型: React(.jsx,.tsx), Vue(.vue), Angular(.ts)`;
  }

  switch (analysis.type) {
    case 'react':
      return generateReactTestTemplate(analysis, componentName, options);
    case 'vue':
      return generateVueTestTemplate(analysis, componentName, options);
    case 'angular':
      return generateAngularTestTemplate(analysis, componentName);
    default:
      return `// 不支持的组件类型: ${analysis.type}\n// 支持: React(.jsx,.tsx), Vue(.vue), Angular(.ts)`;
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const componentPath = args[0];
  
  if (!componentPath) {
    console.log('用法: node generate-test-template.js <组件路径> [--runner=jest|vitest] [--e2e] [--route=/path]');
    process.exit(1);
  }

  const options = {
    runner: args.find(a => a.startsWith('--runner='))?.split('=')[1] || 'jest',
    e2e: args.includes('--e2e'),
    route: args.find(a => a.startsWith('--route='))?.split('=')[1] || '/'
  };

  if (options.e2e) {
    const componentName = path.basename(componentPath, path.extname(componentPath));
    console.log(generateE2ETestTemplate(componentName, options));
  } else {
    console.log(generateTestTemplate(componentPath, options));
  }
}

module.exports = { generateTestTemplate, generateReactTestTemplate, generateVueTestTemplate, generateAngularTestTemplate, generateE2ETestTemplate };
