#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
前端依赖检查器

功能：检查项目中是否存在指定的依赖包、API 或配置项。
特点：完全独立运行，支持 npm/yarn/pnpm 多种包管理器。

使用方式：
    python check_dependency.py lodash
    python check_dependency.py --package react --api useState
    python check_dependency.py --config vite.config.js --key plugins
"""

import os
import sys
import json
import re
import argparse
from pathlib import Path
from typing import Optional, List, Dict, Tuple
from dataclasses import dataclass


@dataclass
class CheckResult:
    """检查结果"""
    name: str
    exists: bool
    version: Optional[str] = None
    location: Optional[str] = None
    details: Optional[str] = None


def find_package_json(start_dir: str = None) -> Optional[str]:
    """查找 package.json 文件"""
    if start_dir is None:
        start_dir = os.getcwd()
    
    current = Path(start_dir)
    
    while current != current.parent:
        package_json = current / 'package.json'
        if package_json.exists():
            return str(package_json)
        current = current.parent
    
    return None


def find_config_file(config_name: str, start_dir: str = None) -> Optional[str]:
    """查找配置文件"""
    if start_dir is None:
        start_dir = os.getcwd()
    
    current = Path(start_dir)
    
    config_variants = [
        config_name,
        f"{config_name}.js",
        f"{config_name}.ts",
        f"{config_name}.mjs",
        f"{config_name}.cjs",
    ]
    
    while current != current.parent:
        for variant in config_variants:
            config_path = current / variant
            if config_path.exists():
                return str(config_path)
        current = current.parent
    
    return None


def parse_package_json(package_json_path: str) -> Dict:
    """解析 package.json 文件"""
    try:
        with open(package_json_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except (json.JSONDecodeError, IOError) as e:
        return {"error": str(e)}


def check_npm_package(package_name: str, package_json_path: str) -> CheckResult:
    """检查 npm 包是否存在"""
    data = parse_package_json(package_json_path)
    
    if "error" in data:
        return CheckResult(
            name=package_name,
            exists=False,
            details=f"解析 package.json 失败: {data['error']}"
        )
    
    dependencies = data.get('dependencies', {})
    dev_dependencies = data.get('devDependencies', {})
    peer_dependencies = data.get('peerDependencies', {})
    
    all_deps = {**dependencies, **dev_dependencies, **peer_dependencies}
    
    if package_name in all_deps:
        version = all_deps[package_name]
        dep_type = ""
        if package_name in dependencies:
            dep_type = "dependencies"
        elif package_name in dev_dependencies:
            dep_type = "devDependencies"
        elif package_name in peer_dependencies:
            dep_type = "peerDependencies"
        
        return CheckResult(
            name=package_name,
            exists=True,
            version=version,
            location=dep_type,
            details=f"在 {dep_type} 中找到"
        )
    
    return CheckResult(
        name=package_name,
        exists=False,
        details=f"未在 package.json 中找到 '{package_name}'"
    )


def check_node_modules(package_name: str, start_dir: str = None) -> CheckResult:
    """检查 node_modules 中是否安装了包"""
    if start_dir is None:
        start_dir = os.getcwd()
    
    node_modules_paths = [
        Path(start_dir) / 'node_modules' / package_name,
        Path(start_dir) / 'node_modules' / '@' / package_name.replace('@', '').split('/')[0] / package_name.split('/')[-1] if '@' in package_name else None,
    ]
    
    for path in node_modules_paths:
        if path and path.exists():
            pkg_json = path / 'package.json'
            if pkg_json.exists():
                try:
                    with open(pkg_json, 'r', encoding='utf-8') as f:
                        data = json.load(f)
                    return CheckResult(
                        name=package_name,
                        exists=True,
                        version=data.get('version', 'unknown'),
                        location=str(path),
                        details="已在 node_modules 中安装"
                    )
                except:
                    pass
    
    return CheckResult(
        name=package_name,
        exists=False,
        details=f"node_modules 中未找到 '{package_name}'"
    )


def check_api_in_file(api_name: str, file_path: str) -> Tuple[bool, List[int]]:
    """在文件中搜索 API 使用"""
    if not os.path.exists(file_path):
        return False, []
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except IOError:
        return False, []
    
    patterns = [
        rf'\b{re.escape(api_name)}\b',
        rf'\.{re.escape(api_name)}\s*\(',
        rf'import\s+.*\b{re.escape(api_name)}\b.*from',
        rf'from\s+[\'"][^\'"]*[\'"]\s*\n.*\b{re.escape(api_name)}\b',
    ]
    
    found_lines = []
    lines = content.split('\n')
    
    for i, line in enumerate(lines, 1):
        for pattern in patterns:
            if re.search(pattern, line):
                found_lines.append(i)
                break
    
    return len(found_lines) > 0, found_lines


def check_config_key(config_path: str, key: str) -> CheckResult:
    """检查配置文件中的配置项"""
    if not os.path.exists(config_path):
        return CheckResult(
            name=key,
            exists=False,
            details=f"配置文件 '{config_path}' 不存在"
        )
    
    try:
        with open(config_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except IOError as e:
        return CheckResult(
            name=key,
            exists=False,
            details=f"读取配置文件失败: {e}"
        )
    
    if config_path.endswith('.json'):
        try:
            data = json.loads(content)
            keys = key.split('.')
            current = data
            for k in keys:
                if isinstance(current, dict) and k in current:
                    current = current[k]
                else:
                    return CheckResult(
                        name=key,
                        exists=False,
                        details=f"JSON 配置中未找到 '{key}'"
                    )
            return CheckResult(
                name=key,
                exists=True,
                location=config_path,
                details=f"在 JSON 配置中找到 '{key}'"
            )
        except json.JSONDecodeError:
            pass
    
    patterns = [
        rf'{re.escape(key)}\s*[:=]',
        rf'[\'"]{re.escape(key)}[\'"]\s*:',
        rf'\.{re.escape(key)}\s*='
    ]
    
    for pattern in patterns:
        if re.search(pattern, content):
            return CheckResult(
                name=key,
                exists=True,
                location=config_path,
                details=f"在配置文件中找到 '{key}'"
            )
    
    return CheckResult(
        name=key,
        exists=False,
        details=f"配置文件中未找到 '{key}'"
    )


def format_result(result: CheckResult, format_type: str = 'text') -> str:
    """格式化输出结果"""
    if format_type == 'json':
        data = {
            'name': result.name,
            'exists': result.exists,
            'version': result.version,
            'location': result.location,
            'details': result.details
        }
        return json.dumps(data, ensure_ascii=False, indent=2)
    
    status = "✅ 存在" if result.exists else "❌ 不存在"
    lines = [f"检查项: {result.name}", f"状态: {status}"]
    
    if result.version:
        lines.append(f"版本: {result.version}")
    if result.location:
        lines.append(f"位置: {result.location}")
    if result.details:
        lines.append(f"详情: {result.details}")
    
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(
        description='前端依赖检查器',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  python check_dependency.py lodash
  python check_dependency.py react --check-install
  python check_dependency.py --config vite.config.js --key plugins
  python check_dependency.py --api useState --file src/App.tsx
        """
    )
    
    parser.add_argument('package', nargs='?', help='要检查的包名')
    parser.add_argument('--check-install', action='store_true',
                        help='同时检查 node_modules 是否安装')
    parser.add_argument('--config', '-c', help='配置文件路径或名称')
    parser.add_argument('--key', '-k', help='要检查的配置项')
    parser.add_argument('--api', '-a', help='要搜索的 API 名称')
    parser.add_argument('--file', '-f', help='搜索 API 的文件路径')
    parser.add_argument('--format', choices=['text', 'json'], default='text',
                        help='输出格式 (默认: text)')
    parser.add_argument('--dir', '-d', default='.', help='项目目录 (默认: 当前目录)')
    
    args = parser.parse_args()
    
    project_dir = os.path.abspath(args.dir)
    
    if args.config and args.key:
        config_path = find_config_file(args.config, project_dir)
        if not config_path:
            config_path = args.config
        result = check_config_key(config_path, args.key)
        print(format_result(result, args.format))
        return
    
    if args.api and args.file:
        file_path = os.path.join(project_dir, args.file)
        exists, lines = check_api_in_file(args.api, file_path)
        result = CheckResult(
            name=args.api,
            exists=exists,
            location=f"{args.file}:{','.join(map(str, lines))}" if lines else None,
            details=f"在 {len(lines)} 行找到" if lines else "未找到"
        )
        print(format_result(result, args.format))
        return
    
    if args.package:
        package_json = find_package_json(project_dir)
        
        if not package_json:
            result = CheckResult(
                name=args.package,
                exists=False,
                details="未找到 package.json 文件"
            )
            print(format_result(result, args.format))
            return
        
        result = check_npm_package(args.package, package_json)
        
        if args.check_install and result.exists:
            install_result = check_node_modules(args.package, project_dir)
            if not install_result.exists:
                result.details += " (但未安装到 node_modules)"
        
        print(format_result(result, args.format))
        return
    
    parser.print_help()


if __name__ == '__main__':
    main()
