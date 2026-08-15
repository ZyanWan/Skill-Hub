# Scripts 目录

本目录包含前端 Bug 修复过程中可使用的辅助脚本。所有脚本均为纯 Python 实现，无第三方依赖，可在任何环境下运行。

---

## 脚本列表

| 脚本 | 功能 | 使用场景 |
|------|------|----------|
| [analyze_error.py](#analyze_errorpy) | 解析前端控制台错误信息 | 快速定位错误原因 |
| [generate_report.py](#generate_reportpy) | 生成标准化 Bug Fix 报告 | 输出修复方案文档 |
| [check_dependency.py](#check_dependencypy) | 检查项目依赖和配置 | 验证包/API/配置是否存在 |

---

## analyze_error.py

### 功能
解析前端控制台错误信息，提取关键信息并提供初步分析建议。

### 支持的错误类型
- TypeError
- ReferenceError
- SyntaxError
- RangeError
- NetworkError
- HTTPError (404/500/401/403/400)
- CORS Error

### 使用方式

```bash
# 直接传入错误信息
python analyze_error.py "TypeError: Cannot read property 'x' of undefined"

# 从文件读取错误日志
python analyze_error.py --file error_log.txt

# JSON 格式输出
python analyze_error.py "Failed to fetch" --format json
```

### 输出示例

```
==================================================
前端错误分析结果
==================================================
错误类型: TypeError
错误信息: Cannot read property 'x' of undefined
文件位置: app.js
行号: 42, 列号: 15

可能原因:
  1. 访问了 undefined 对象的属性
  2. 对象未正确初始化就被访问
  3. 异步数据未加载完成就使用

建议操作:
  1. 检查对象初始化逻辑，添加空值判断
  2. 添加 null 检查，确保对象存在后再访问
  3. 添加加载状态判断，使用可选链操作符
==================================================
```

---

## generate_report.py

### 功能
生成标准化的 Bug Fix 报告 Markdown 文档。

### 使用方式

```bash
# 基础用法
python generate_report.py --title "登录按钮无响应" --severity P1

# 指定输出目录
python generate_report.py --title "白屏问题" --output ./docs/bug-fix

# 从 JSON 文件读取详细信息
python generate_report.py --input bug_info.json

# 生成评审优化版本
python generate_report.py --title "登录问题" --version 2

# 输出到控制台
python generate_report.py --title "测试" --stdout
```

### JSON 输入格式

```json
{
  "bug_id": "BUG-001",
  "title": "登录按钮无响应",
  "severity": "P1",
  "description": "点击登录按钮后无任何反应",
  "file_path": "src/pages/Login.tsx",
  "line_number": 42,
  "root_cause": "formRef 未正确绑定",
  "affected_files": [
    {"path": "src/pages/Login.tsx", "impact": "高"}
  ],
  "code_changes": [
    {"path": "src/pages/Login.tsx", "type": "修改", "description": "添加空值检查"}
  ],
  "risks": [
    {"item": "空值检查可能隐藏其他问题", "level": "低", "mitigation": "添加 warning 日志"}
  ],
  "tests": [
    {"type": "单元测试", "content": "formRef 为空时的处理", "method": "Jest mock"}
  ]
}
```

---

## check_dependency.py

### 功能
检查项目中是否存在指定的依赖包、API 或配置项，避免虚构依赖。

### 使用方式

```bash
# 检查 npm 包是否在 package.json 中
python check_dependency.py lodash

# 同时检查是否已安装到 node_modules
python check_dependency.py react --check-install

# 检查配置文件中的配置项
python check_dependency.py --config vite.config.js --key plugins

# 检查 API 是否在文件中使用
python check_dependency.py --api useState --file src/App.tsx

# 指定项目目录
python check_dependency.py axios --dir /path/to/project

# JSON 格式输出
python check_dependency.py react --format json
```

### 输出示例

```
检查项: lodash
状态: ✅ 存在
版本: ^4.17.21
位置: dependencies
详情: 在 dependencies 中找到
```

---

## 注意事项

1. **Python 版本**：所有脚本需要 Python 3.6+ 环境
2. **无第三方依赖**：脚本仅使用 Python 标准库，无需安装额外包
3. **跨平台兼容**：支持 Windows/macOS/Linux
4. **编码处理**：所有文件读写使用 UTF-8 编码

---

## 集成建议

在 SKILL.md 中引用这些脚本：

```markdown
> 💡 可使用脚本辅助分析：
> - `python scripts/analyze_error.py "错误信息"` - 解析错误
> - `python scripts/check_dependency.py 包名` - 验证依赖
> - `python scripts/generate_report.py --title "标题"` - 生成报告
```
