#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bug Fix 报告生成器

功能：生成标准化的 Bug Fix 报告文档。
特点：完全独立运行，不依赖任何项目结构或框架。

使用方式：
    python generate_report.py --title "登录按钮无响应" --severity P1
    python generate_report.py --input bug_info.json
"""

import os
import sys
import json
import argparse
from datetime import datetime
from typing import Optional
from dataclasses import dataclass, field, asdict


@dataclass
class BugInfo:
    """Bug 信息数据结构"""
    bug_id: Optional[str] = None
    title: str = ""
    severity: str = "P2"
    description: str = ""
    file_path: Optional[str] = None
    line_number: Optional[int] = None
    root_cause: str = ""
    analysis_process: str = ""
    affected_files: list = field(default_factory=list)
    fix_strategy: str = ""
    code_changes: list = field(default_factory=list)
    risks: list = field(default_factory=list)
    tests: list = field(default_factory=list)
    reviewer_notes: list = field(default_factory=list)


def generate_report(bug_info: BugInfo, version: int = 1, review_history: list = None) -> str:
    """生成 Bug Fix 报告"""
    
    today = datetime.now().strftime("%Y-%m-%d")
    
    lines = [
        f"# Bug Fix 报告",
        "",
        "## 基本信息",
        "",
        "| 项目 | 内容 |",
        "|------|------|",
        f"| Bug编号 | {bug_info.bug_id or 'N/A'} |",
        f"| 标题 | {bug_info.title or '待填写'} |",
        f"| 严重程度 | {bug_info.severity} |",
        f"| 报告日期 | {today} |",
        f"| 版本 | v{version} |",
        "",
        "## 问题描述",
        "",
        bug_info.description or "_待填写问题描述_",
        "",
    ]
    
    if bug_info.file_path:
        lines.extend([
            f"**问题位置**: `{bug_info.file_path}`",
            "",
        ])
        if bug_info.line_number:
            lines[-2] = f"**问题位置**: `{bug_info.file_path}:{bug_info.line_number}`"
    
    lines.extend([
        "## 根因分析",
        "",
        "### 问题现象",
        "_描述观察到的具体现象_",
        "",
        "### 分析过程",
        "",
    ])
    
    if bug_info.analysis_process:
        lines.append(bug_info.analysis_process)
    else:
        lines.extend([
            "```",
            "Step 1: [分析步骤]",
            "  - 观察：[观察到什么]",
            "  - 推断：[得出什么结论]",
            "",
            "Step 2: [分析步骤]",
            "  - ...",
            "```",
        ])
    
    lines.extend([
        "",
        "### 根因定位",
        "",
        bug_info.root_cause or "_待填写根本原因_",
        "",
        "### 影响范围",
        "",
    ])
    
    if bug_info.affected_files:
        lines.append("| 文件路径 | 影响程度 |")
        lines.append("|----------|----------|")
        for file_info in bug_info.affected_files:
            if isinstance(file_info, dict):
                lines.append(f"| `{file_info.get('path', '')}` | {file_info.get('impact', '待评估')} |")
            else:
                lines.append(f"| `{file_info}` | 待评估 |")
    else:
        lines.append("_待填写受影响的文件列表_")
    
    lines.extend([
        "",
        "## 修复方案",
        "",
        "### 修复目标",
        "_描述修复后的预期状态_",
        "",
        "### 修改范围",
        "",
        "| 文件路径 | 修改类型 | 说明 |",
        "|----------|----------|------|",
    ])
    
    if bug_info.code_changes:
        for change in bug_info.code_changes:
            if isinstance(change, dict):
                lines.append(f"| `{change.get('path', '')}` | {change.get('type', '修改')} | {change.get('description', '')} |")
    else:
        lines.append("| _待填写_ | _待填写_ | _待填写_ |")
    
    lines.extend([
        "",
        "### 修复策略",
        "",
    ])
    
    if bug_info.fix_strategy:
        lines.append(bug_info.fix_strategy)
    else:
        lines.extend([
            "```代码语言",
            "// 修复代码示例",
            "```",
        ])
    
    lines.extend([
        "",
        "### 风险评估",
        "",
        "| 风险项 | 影响程度 | 缓解措施 |",
        "|--------|----------|----------|",
    ])
    
    if bug_info.risks:
        for risk in bug_info.risks:
            if isinstance(risk, dict):
                lines.append(f"| {risk.get('item', '')} | {risk.get('level', '中')} | {risk.get('mitigation', '')} |")
    else:
        lines.append("| _待评估_ | _待评估_ | _待评估_ |")
    
    lines.extend([
        "",
        "## 测试计划",
        "",
        "| 测试类型 | 测试内容 | 验证方法 |",
        "|----------|----------|----------|",
    ])
    
    if bug_info.tests:
        for test in bug_info.tests:
            if isinstance(test, dict):
                lines.append(f"| {test.get('type', '')} | {test.get('content', '')} | {test.get('method', '')} |")
    else:
        lines.extend([
            "| 单元测试 | _待填写_ | _待填写_ |",
            "| 回归测试 | _待填写_ | _待填写_ |",
        ])
    
    lines.extend([
        "",
        "## 执行建议",
        "",
        "### 执行前准备",
        "- [ ] 备份相关代码",
        "- [ ] 确认开发环境配置",
        "- [ ] 准备测试数据",
        "",
        "### 执行步骤",
        "1. _待填写执行步骤_",
        "",
        "### 验证步骤",
        "1. _待填写验证步骤_",
        "",
    ])
    
    if bug_info.reviewer_notes:
        lines.extend([
            "## 评审要点",
            "",
        ])
        for note in bug_info.reviewer_notes:
            lines.append(f"- {note}")
        lines.append("")
    
    if review_history and version > 1:
        lines.extend([
            "## 评审记录",
            "",
            "### 评审历史",
            "",
            "| 版本 | 评审日期 | 评审结论 | 主要意见 |",
            "|------|----------|----------|----------|",
        ])
        for record in review_history:
            lines.append(f"| v{record.get('version', '')} | {record.get('date', '')} | {record.get('result', '')} | {record.get('comment', '')} |")
        lines.append("")
    
    lines.extend([
        "---",
        f"*报告生成时间: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}*",
    ])
    
    return "\n".join(lines)


def generate_filename(title: str, version: int = 1) -> str:
    """生成报告文件名"""
    today = datetime.now().strftime("%Y%m%d")
    safe_title = "".join(c for c in title if c.isalnum() or c in ('-', '_'))[:20]
    
    if version > 1:
        return f"bugfix_{safe_title}_{today}_001_v{version}.md"
    return f"bugfix_{safe_title}_{today}_001.md"


def save_report(content: str, output_dir: str, filename: str) -> str:
    """保存报告到文件"""
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    
    filepath = os.path.join(output_dir, filename)
    
    counter = 1
    base_name = filename.replace('.md', '')
    while os.path.exists(filepath):
        new_filename = f"{base_name}_{counter}.md"
        filepath = os.path.join(output_dir, new_filename)
        counter += 1
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    return filepath


def main():
    parser = argparse.ArgumentParser(
        description='Bug Fix 报告生成器',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  python generate_report.py --title "登录按钮无响应" --severity P1
  python generate_report.py --input bug_info.json --output ./bug-fix
  python generate_report.py --title "白屏问题" --version 2
        """
    )
    
    parser.add_argument('--title', '-t', default='待分析问题', help='Bug 标题')
    parser.add_argument('--severity', '-s', choices=['P0', 'P1', 'P2'], default='P2',
                        help='严重程度 (默认: P2)')
    parser.add_argument('--bug-id', '-i', help='Bug 编号')
    parser.add_argument('--description', '-d', help='问题描述')
    parser.add_argument('--input', '-f', help='从 JSON 文件读取 Bug 信息')
    parser.add_argument('--output', '-o', default='./reports/frontend-bug-fix', help='输出目录 (默认: ./reports/frontend-bug-fix)')
    parser.add_argument('--version', '-v', type=int, default=1, help='报告版本号')
    parser.add_argument('--stdout', action='store_true', help='输出到标准输出而非文件')
    
    args = parser.parse_args()
    
    if args.input:
        try:
            with open(args.input, 'r', encoding='utf-8') as f:
                data = json.load(f)
            bug_info = BugInfo(**data)
        except FileNotFoundError:
            print(f"错误: 文件 '{args.input}' 不存在")
            sys.exit(1)
        except json.JSONDecodeError as e:
            print(f"错误: JSON 解析失败 - {e}")
            sys.exit(1)
        except TypeError as e:
            print(f"错误: 数据结构不匹配 - {e}")
            sys.exit(1)
    else:
        bug_info = BugInfo(
            bug_id=args.bug_id,
            title=args.title,
            severity=args.severity,
            description=args.description or ""
        )
    
    report = generate_report(bug_info, args.version)
    
    if args.stdout:
        print(report)
    else:
        filename = generate_filename(bug_info.title, args.version)
        filepath = save_report(report, args.output, filename)
        print(f"报告已生成: {filepath}")


if __name__ == '__main__':
    main()
