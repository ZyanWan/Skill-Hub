#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
前端错误信息解析器

功能：解析前端控制台错误信息，提取关键信息并提供初步分析建议。
特点：完全独立运行，不依赖任何项目结构或框架。

使用方式：
    python analyze_error.py "Cannot read property 'x' of undefined"
    python analyze_error.py --file error_log.txt
"""

import re
import sys
import json
from datetime import datetime
from typing import Optional
from dataclasses import dataclass, asdict


@dataclass
class ParsedError:
    """解析后的错误信息结构"""
    error_type: str
    message: str
    file_path: Optional[str] = None
    line_number: Optional[int] = None
    column_number: Optional[int] = None
    stack_trace: Optional[str] = None
    possible_causes: list = None
    suggested_actions: list = None
    
    def __post_init__(self):
        if self.possible_causes is None:
            self.possible_causes = []
        if self.suggested_actions is None:
            self.suggested_actions = []


ERROR_PATTERNS = {
    'TypeError': {
        'patterns': [
            r"TypeError:\s*(.+)",
            r"Uncaught TypeError:\s*(.+)",
            r"TypeError:\s*(.+?)\s+at",
        ],
        'common_causes': {
            "Cannot read property '(.+)' of undefined": [
                "访问了 undefined 对象的属性",
                "对象未正确初始化就被访问",
                "异步数据未加载完成就使用"
            ],
            "Cannot read property '(.+)' of null": [
                "访问了 null 对象的属性",
                "DOM 元素未找到",
                "组件卸载后仍尝试访问"
            ],
            "(.+) is not a function": [
                "方法名拼写错误",
                "对象类型与预期不符",
                "导入的模块不包含该方法"
            ],
            "(.+) is not defined": [
                "变量未声明",
                "变量作用域问题",
                "拼写错误或导入失败"
            ],
        }
    },
    'ReferenceError': {
        'patterns': [
            r"ReferenceError:\s*(.+)",
            r"Uncaught ReferenceError:\s*(.+)",
        ],
        'common_causes': {
            "(.+) is not defined": [
                "变量未声明就使用",
                "变量在声明前被访问（TDZ）",
                "模块导入路径错误"
            ],
        }
    },
    'SyntaxError': {
        'patterns': [
            r"SyntaxError:\s*(.+)",
            r"Uncaught SyntaxError:\s*(.+)",
        ],
        'common_causes': {
            "Unexpected token '(.+)'": [
                "语法错误，可能是括号不匹配",
                "缺少必要的符号",
                "JSON 格式错误"
            ],
            "Unexpected end of input": [
                "代码不完整，缺少闭合符号",
                "字符串或模板字符串未闭合"
            ],
        }
    },
    'RangeError': {
        'patterns': [
            r"RangeError:\s*(.+)",
            r"Uncaught RangeError:\s*(.+)",
        ],
        'common_causes': {
            "Maximum call stack size exceeded": [
                "无限递归调用",
                "循环依赖导致死循环",
                "缺少递归终止条件"
            ],
            "Invalid array length": [
                "数组长度设置为负数或非整数",
                "内存溢出"
            ],
        }
    },
    'NetworkError': {
        'patterns': [
            r"Failed to fetch",
            r"NetworkError",
            r"ERR_NETWORK",
            r"Net::ERR_",
        ],
        'common_causes': {
            "_default_": [
                "网络连接问题",
                "CORS 跨域限制",
                "请求超时",
                "服务端未响应"
            ],
        }
    },
    'HTTPError': {
        'patterns': [
            r"(\d{3})\s*(.+)?",
            r"HTTP Error (\d{3})",
            r"status:\s*(\d{3})",
        ],
        'common_causes': {
            "404": ["请求的资源不存在", "API 路径错误", "路由配置问题"],
            "500": ["服务器内部错误", "后端代码异常", "数据库错误"],
            "401": ["未授权访问", "Token 过期或无效", "未登录"],
            "403": ["权限不足", "资源访问被禁止"],
            "400": ["请求参数错误", "数据格式不正确"],
        }
    },
    'CORSError': {
        'patterns': [
            r"CORS policy",
            r"Cross-Origin",
            r"Access-Control",
        ],
        'common_causes': {
            "_default_": [
                "跨域请求被阻止",
                "服务端未配置 CORS 头",
                "请求方法不在允许列表",
                "请求头不在允许列表"
            ],
        }
    },
}


def extract_location(error_text: str) -> tuple:
    """提取错误发生的文件位置和行号"""
    location_patterns = [
        r"at\s+(.+?):(\d+):(\d+)",
        r"at\s+(.+?):(\d+)",
        r"\((.+?):(\d+):(\d+)\)",
        r"\((.+?):(\d+)\)",
        r"(.+\.js):(\d+):(\d+)",
        r"(.+\.ts):(\d+):(\d+)",
        r"(.+\.tsx):(\d+):(\d+)",
        r"(.+\.vue):(\d+):(\d+)",
    ]
    
    for pattern in location_patterns:
        match = re.search(pattern, error_text)
        if match:
            groups = match.groups()
            file_path = groups[0].strip()
            line_number = int(groups[1]) if len(groups) > 1 else None
            column_number = int(groups[2]) if len(groups) > 2 else None
            return file_path, line_number, column_number
    
    return None, None, None


def identify_error_type(error_text: str) -> tuple:
    """识别错误类型"""
    for error_type, config in ERROR_PATTERNS.items():
        for pattern in config['patterns']:
            match = re.search(pattern, error_text, re.IGNORECASE)
            if match:
                message = match.group(1) if match.groups() else match.group(0)
                return error_type, message.strip()
    
    return 'Unknown', error_text.strip()


def find_possible_causes(error_type: str, message: str) -> list:
    """根据错误类型和消息查找可能的原因"""
    if error_type not in ERROR_PATTERNS:
        return ["未知错误类型，需要进一步分析"]
    
    causes_config = ERROR_PATTERNS[error_type].get('common_causes', {})
    
    for pattern, causes in causes_config.items():
        if pattern == "_default_":
            continue
        if re.search(pattern, message, re.IGNORECASE):
            return causes
    
    if "_default_" in causes_config:
        return causes_config["_default_"]
    
    return ["需要根据具体代码上下文分析"]


def generate_suggested_actions(error_type: str, causes: list) -> list:
    """生成建议的排查动作"""
    actions = []
    
    action_mapping = {
        "访问了 undefined 对象的属性": "检查对象初始化逻辑，添加空值判断",
        "访问了 null 对象的属性": "添加 null 检查，确保对象存在后再访问",
        "DOM 元素未找到": "检查元素选择器，确认元素是否已渲染",
        "组件卸载后仍尝试访问": "在 useEffect 清理函数中取消订阅或重置引用",
        "异步数据未加载完成就使用": "添加加载状态判断，使用可选链操作符",
        "方法名拼写错误": "检查方法名拼写，对照文档确认正确名称",
        "对象类型与预期不符": "添加类型检查，使用 typeof 或 instanceof",
        "导入的模块不包含该方法": "检查模块导出内容，确认导入路径正确",
        "变量未声明": "声明变量，检查作用域",
        "变量作用域问题": "检查变量声明位置，避免闭包陷阱",
        "变量未声明就使用": "确保变量在使用前已声明和初始化",
        "变量在声明前被访问（TDZ）": "将变量声明移到使用前，避免暂时性死区",
        "模块导入路径错误": "检查导入路径，确认模块是否存在",
        "语法错误，可能是括号不匹配": "检查括号配对，使用编辑器语法高亮辅助",
        "缺少必要的符号": "检查代码完整性，补充缺失符号",
        "JSON 格式错误": "使用 JSON.parse 包装在 try-catch 中",
        "代码不完整，缺少闭合符号": "检查代码块闭合，确保括号成对",
        "无限递归调用": "检查递归终止条件，添加边界检查",
        "循环依赖导致死循环": "重构代码，消除循环依赖",
        "缺少递归终止条件": "添加递归退出条件",
        "网络连接问题": "检查网络状态，添加重试机制",
        "CORS 跨域限制": "配置服务端 CORS 头，或使用代理",
        "请求超时": "增加请求超时时间，添加超时处理",
        "服务端未响应": "检查服务端状态，添加错误处理",
        "请求的资源不存在": "检查 API 路径，确认资源存在",
        "API 路径错误": "对照 API 文档确认正确路径",
        "服务器内部错误": "查看服务端日志，联系后端开发",
        "未授权访问": "检查 Token 是否有效，重新登录",
        "权限不足": "确认用户权限，联系管理员",
        "请求参数错误": "检查请求参数格式和内容",
        "跨域请求被阻止": "配置 CORS 或使用代理服务器",
    }
    
    for cause in causes:
        if cause in action_mapping:
            actions.append(action_mapping[cause])
        else:
            actions.append(f"针对「{cause}」进行排查")
    
    if not actions:
        actions = [
            "1. 查看完整错误堆栈",
            "2. 定位错误发生的文件和行号",
            "3. 检查相关代码逻辑",
            "4. 添加必要的错误处理"
        ]
    
    return actions


def parse_error(error_text: str) -> ParsedError:
    """解析错误信息的主函数"""
    error_text = error_text.strip()
    
    error_type, message = identify_error_type(error_text)
    file_path, line_number, column_number = extract_location(error_text)
    possible_causes = find_possible_causes(error_type, message)
    suggested_actions = generate_suggested_actions(error_type, possible_causes)
    
    return ParsedError(
        error_type=error_type,
        message=message,
        file_path=file_path,
        line_number=line_number,
        column_number=column_number,
        possible_causes=possible_causes,
        suggested_actions=suggested_actions
    )


def format_output(parsed: ParsedError, output_format: str = 'text') -> str:
    """格式化输出结果"""
    if output_format == 'json':
        return json.dumps(asdict(parsed), ensure_ascii=False, indent=2)
    
    lines = [
        "=" * 50,
        "前端错误分析结果",
        "=" * 50,
        f"错误类型: {parsed.error_type}",
        f"错误信息: {parsed.message}",
    ]
    
    if parsed.file_path:
        lines.append(f"文件位置: {parsed.file_path}")
    if parsed.line_number:
        location = f"行号: {parsed.line_number}"
        if parsed.column_number:
            location += f", 列号: {parsed.column_number}"
        lines.append(location)
    
    lines.extend([
        "",
        "可能原因:",
    ])
    for i, cause in enumerate(parsed.possible_causes, 1):
        lines.append(f"  {i}. {cause}")
    
    lines.extend([
        "",
        "建议操作:",
    ])
    for i, action in enumerate(parsed.suggested_actions, 1):
        lines.append(f"  {i}. {action}")
    
    lines.append("=" * 50)
    
    return "\n".join(lines)


def main():
    import argparse
    
    parser = argparse.ArgumentParser(
        description='前端错误信息解析器',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  python analyze_error.py "TypeError: Cannot read property 'x' of undefined"
  python analyze_error.py --file error_log.txt
  python analyze_error.py "Failed to fetch" --format json
        """
    )
    
    parser.add_argument('error', nargs='?', help='错误信息文本')
    parser.add_argument('--file', '-f', help='从文件读取错误信息')
    parser.add_argument('--format', choices=['text', 'json'], default='text',
                        help='输出格式 (默认: text)')
    
    args = parser.parse_args()
    
    if args.file:
        try:
            with open(args.file, 'r', encoding='utf-8') as f:
                error_text = f.read()
        except FileNotFoundError:
            print(f"错误: 文件 '{args.file}' 不存在")
            sys.exit(1)
    elif args.error:
        error_text = args.error
    else:
        parser.print_help()
        sys.exit(1)
    
    parsed = parse_error(error_text)
    print(format_output(parsed, args.format))


if __name__ == '__main__':
    main()
