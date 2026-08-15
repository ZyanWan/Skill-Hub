#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""skill-tool.py — Skill-Hub 技能目录与导入包统一工具。

子命令：
  missing      找出 skill-main 中未登记到 INDEX.md 的技能
  index-update 将新技能条目插入 INDEX.md（从 JSON 读取），并更新分类数量
  zip          按"单技能=单 zip（包裹式）"规范打包技能目录到 input-zip
  rewrap       把平铺式 zip（SKILL.md 在根）规范为包裹式
  audit        复核 input-zip 打包结构（映射/结构/重复/链接）
  sync-index   将 input-zip/INDEX.md 从 skill-main/INDEX.md 同步（链接带 .zip）
  verify       最终完整性校验（目录、zip、INDEX.md 三方对齐）

仅依赖 Python 标准库，无第三方依赖。
"""
import argparse
import collections
import io
import json
import os
import re
import sys
import zipfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
DEFAULT_SKILL_MAIN = REPO / 'skill-main'
DEFAULT_INPUT_ZIP = REPO / 'input-zip'

# 一级分类目录 -> INDEX.md 章节显示名（与 INDEX.md 保持一致）
CATEGORY_SECTIONS = [
    ('general', 'office-files', 'Office Files 文档处理'),
    ('general', 'design', 'Design 视觉设计'),
    ('general', 'audio-video', 'Audio/Video 音视频'),
    ('general', 'search', 'Search 信息搜索'),
    ('general', 'writing', 'Writing 写作研究'),
    ('general', 'dev-test', 'Dev & Testing 开发测试'),
    ('general', 'skill-dev', 'Skill Development 技能开发'),
    ('general', 'collaboration', 'Collaboration 协作平台'),
    ('career', 'ai-engineering', 'AI Engineering AI工程'),
    ('career', 'marketing', 'Marketing 市场营销'),
    ('career', 'pm', 'Product Manager 产品经理'),
    ('career', 'job-search', 'Job Search 求职技能'),
]


# ---------- 通用辅助 ----------

def posix(p):
    return p.replace(os.sep, '/')


def iter_skill_dirs(skill_main):
    """返回 skill_main 下所有直接含 SKILL.md 的目录（posix 相对路径集合）。"""
    out = set()
    for dirpath, _dirs, filenames in os.walk(skill_main):
        if 'SKILL.md' in filenames:
            out.add(posix(os.path.relpath(dirpath, skill_main)))
    return out


def read_index_dirs(index_path):
    """解析 INDEX.md 中已登记的技能目录路径（去掉 .zip 后缀）。"""
    reg = set()
    with io.open(index_path, encoding='utf-8') as f:
        for line in f:
            m = re.search(r'\[[^\]]+\]\(\./([^)]+)\)', line)
            if m:
                p = m.group(1).rstrip('/')
                if p.endswith('.zip'):
                    p = p[:-4]
                reg.add(p)
    return reg


def read_frontmatter(skill_dir):
    """读取 SKILL.md 的 name/description。"""
    fp = os.path.join(skill_dir, 'SKILL.md')
    try:
        txt = io.open(fp, encoding='utf-8').read()
    except OSError:
        return '', ''
    fm = re.search(r'^---\s*\n(.*?)\n---', txt, re.S)
    if not fm:
        return '', ''
    body = fm.group(1)
    nm = re.search(r'^name:\s*(.+)$', body, re.M)
    de = re.search(r'^description:\s*(.+)$', body, re.M)
    name = nm.group(1).strip() if nm else ''
    desc = de.group(1).strip().strip('"\u201c\u201d') if de else ''
    return name, desc


def section_for(relpath):
    """按路径前缀推断所属 INDEX.md 章节显示名。"""
    parts = relpath.split('/')
    if len(parts) < 2:
        return None
    top, cat = parts[0], parts[1]
    for t, c, display in CATEGORY_SECTIONS:
        if t == top and c == cat:
            return display
    return None


def classify_zip(zip_path):
    """分类 zip 结构。返回 ('wrapped'|'flat'|'odd', detail, skill_md_count)。"""
    try:
        with zipfile.ZipFile(zip_path) as zf:
            names = zf.namelist()
    except Exception as e:
        return ('unreadable', str(e), 0)
    tops = collections.OrderedDict()
    for n in names:
        top = n.split('/')[0]
        tops.setdefault(top, None)
    keys = list(tops.keys())
    n_skill = sum(1 for n in names if n.endswith('/SKILL.md'))
    if 'SKILL.md' in keys:
        return ('flat', 'SKILL.md at zip root', n_skill)
    if len(keys) == 1:
        folder = keys[0]
        if (folder + '/SKILL.md') in names:
            return ('wrapped', 'single folder with SKILL.md', n_skill)
        return ('odd', 'single folder %r without SKILL.md' % folder, n_skill)
    return ('odd', 'top-level: %r' % keys[:12], n_skill)


def create_wrapped_zip(source_dir, target_zip):
    """包裹式打包：zip 根含技能文件夹本身。"""
    os.makedirs(os.path.dirname(target_zip), exist_ok=True)
    base = os.path.basename(source_dir)
    with zipfile.ZipFile(target_zip, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        zf.writestr(base + '/', '')
        for root, dirs, files in os.walk(source_dir):
            rel = os.path.relpath(root, os.path.dirname(source_dir))
            for d in sorted(dirs):
                zf.writestr(posix(os.path.join(rel, d)) + '/', '')
            for fn in sorted(files):
                zf.write(os.path.join(root, fn), posix(os.path.join(rel, fn)))


def rewrite_wrapped(zip_path):
    """把平铺式 zip 重写为包裹式（内容不变，仅加技能文件夹前缀）。"""
    folder = os.path.splitext(os.path.basename(zip_path))[0]
    tmp = zip_path + '.tmp'
    with zipfile.ZipFile(zip_path) as zin:
        items = zin.infolist()
        with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zout:
            for it in items:
                data = zin.read(it.filename)
                new = zipfile.ZipInfo(folder + '/' + it.filename, date_time=it.date_time)
                new.compress_type = zipfile.ZIP_DEFLATED
                new.external_attr = it.external_attr
                new.create_system = it.create_system
                zout.writestr(new, data)
    os.replace(tmp, zip_path)


# ---------- 子命令实现 ----------

def cmd_missing(args):
    skill_dirs = iter_skill_dirs(args.skill_main)
    reg = read_index_dirs(args.index)
    missing = sorted(d for d in skill_dirs if d not in reg)
    rows = []
    for d in missing:
        name, desc = read_frontmatter(os.path.join(args.skill_main, d))
        rows.append({'path': d, 'name': name, 'description': desc})
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=1))
    else:
        print('未登记到 INDEX.md 的技能: %d 个' % len(rows))
        for r in rows:
            print('  %-70s %s' % (r['path'], r['name'][:40]))
    return 0


def cmd_index_update(args):
    with io.open(args.entries, encoding='utf-8') as f:
        entries = json.load(f)
    if not isinstance(entries, list):
        print('entries 文件必须为 JSON 数组 [{path, description}]', file=sys.stderr)
        return 2

    with io.open(args.index, encoding='utf-8') as f:
        lines = f.read().splitlines(keepends=True)
    reg = read_index_dirs(args.index)

    # 构建章节结构：{display: {'rows': [(line_idx, text)], 'sep': line_idx}}
    sections = {}
    cur = None
    for i, line in enumerate(lines):
        hm = re.match(r'^## (.+)\n?$', line)
        if hm:
            cur = hm.group(1).strip()
            sections.setdefault(cur, {'rows': [], 'sep': None})
            continue
        if cur is None:
            continue
        if re.match(r'^\|[-| :]+\|\s*$', line) and sections[cur]['sep'] is None:
            sections[cur]['sep'] = i
        if line.startswith('| [') and '](./' in line:
            sections[cur]['rows'].append(i)

    # 生成待插入行
    inserts = collections.defaultdict(list)  # display -> [(row_text, path)]
    for e in entries:
        path = e['path'].strip()
        if path in reg:
            print('跳过（已登记）: %s' % path)
            continue
        if not os.path.isdir(os.path.join(args.skill_main, path)):
            print('警告：技能目录不存在，跳过: %s' % path, file=sys.stderr)
            continue
        display = section_for(path)
        if display is None:
            print('警告：无法判断章节，跳过: %s' % path, file=sys.stderr)
            continue
        name, _desc = read_frontmatter(os.path.join(args.skill_main, path))
        name = name or path.rsplit('/', 1)[-1]
        desc = e.get('description') or _desc
        row = '| [%s](./%s) | %s |\n' % (name, path, desc)
        inserts[display].append((row, path))
        reg.add(path)

    if not inserts:
        print('没有需要插入的条目。')
        return 0

    if args.dry_run:
        for display, rows in inserts.items():
            print('[dry-run] 章节 %s 将插入 %d 行:' % (display, len(rows)))
            for row, _p in rows:
                print('    ' + row.strip())
        return 0

    # 插入：按章节最后一行之后；更新计数
    added = 0
    for display, rows in inserts.items():
        sec = sections.get(display)
        if sec is None or not sec['rows']:
            print('警告：找不到章节 %s 的插入点，跳过 %d 行' % (display, len(rows)), file=sys.stderr)
            continue
        anchor = sec['rows'][-1]
        new_lines = [r for r, _p in rows]
        lines[anchor + 1:anchor + 1] = new_lines
        added += len(rows)
    # 更新计数表
    for display, rows in inserts.items():
        pat = re.compile(r'^(\| \[' + re.escape(display) + r'\]\(#[^)]+\) \|[^|]*\| )(\d+)( \|\s*)$')
        for i, line in enumerate(lines):
            m = pat.match(line)
            if m:
                n = int(m.group(2)) + len(rows)
                lines[i] = m.group(1) + str(n) + m.group(3)
                break

    if args.dry_run:
        return 0
    with io.open(args.index, 'w', encoding='utf-8', newline='') as f:
        f.write(''.join(lines))
    print('已插入 %d 个条目，并更新分类数量。' % added)
    return 0


def cmd_zip(args):
    skill_dirs = iter_skill_dirs(args.skill_main)
    if args.only_missing:
        existing = set()
        for dirpath, _dirs, filenames in os.walk(args.dest):
            for fn in filenames:
                if fn.lower().endswith('.zip'):
                    existing.add(posix(os.path.relpath(os.path.join(dirpath, fn), args.dest))[:-4])
        targets = sorted(d for d in skill_dirs if d not in existing)
    else:
        targets = sorted(skill_dirs)

    ok, fail = 0, []
    for d in targets:
        src = os.path.join(args.skill_main, d)
        tgt = os.path.join(args.dest, d + '.zip')
        if os.path.exists(tgt) and not args.force:
            ok += 1
            continue
        if args.dry_run:
            print('[dry-run] 打包 %s -> %s' % (d, posix(os.path.relpath(tgt, args.dest))))
            ok += 1
            continue
        try:
            create_wrapped_zip(src, tgt)
            ok += 1
        except Exception as e:
            fail.append((d, str(e)))
    print('zip 完成: %s%d 个' % ('(dry-run) ' if args.dry_run else '', ok))
    for d, e in fail:
        print('  FAIL %s -> %s' % (d, e), file=sys.stderr)
    return 1 if fail else 0


def cmd_rewrap(args):
    zips = []
    for dirpath, _dirs, filenames in os.walk(args.dir):
        for fn in filenames:
            if fn.lower().endswith('.zip'):
                zips.append(os.path.join(dirpath, fn))
    flat = [zp for zp in zips if classify_zip(zp)[0] == 'flat']
    print('平铺式 zip: %d 个' % len(flat))
    if args.dry_run:
        for zp in flat:
            print('  [dry-run] %s' % posix(os.path.relpath(zp, args.dir)))
        return 0
    fail = 0
    for zp in flat:
        try:
            rewrite_wrapped(zp)
        except Exception as e:
            fail += 1
            print('  FAIL %s -> %s' % (posix(os.path.relpath(zp, args.dir)), e), file=sys.stderr)
    print('已重打包 %d 个，失败 %d 个。' % (len(flat) - fail, fail))
    return 1 if fail else 0


def cmd_audit(args):
    skill_dirs = iter_skill_dirs(args.skill_main)
    zips = {}
    for dirpath, _dirs, filenames in os.walk(args.dir):
        for fn in filenames:
            if fn.lower().endswith('.zip'):
                rel = posix(os.path.relpath(os.path.join(dirpath, fn), args.dir))
                zips[rel] = os.path.join(dirpath, fn)

    report = {
        'skill_dirs': len(skill_dirs),
        'zips': len(zips),
        'missing_zip': sorted(d for d in skill_dirs if (d + '.zip') not in zips),
        'orphan_zips': sorted(z for z in zips if z[:-4] not in skill_dirs),
        'flat_zips': [],
        'odd_zips': [],
        'multi_skill_zips': [],
        'duplicates': [],
    }
    by_base = collections.defaultdict(list)
    for z, zp in zips.items():
        kind, detail, n = classify_zip(zp)
        by_base[os.path.basename(z)].append(z)
        if kind == 'flat':
            report['flat_zips'].append(z)
        elif kind == 'odd':
            report['odd_zips'].append((z, detail))
        if n > 1:
            report['multi_skill_zips'].append((z, n))
    report['duplicates'] = {b: v for b, v in by_base.items() if len(v) > 1}

    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=1))
        return 0
    print('技能目录: %d | zip: %d' % (report['skill_dirs'], report['zips']))
    print('A. 缺 zip 的技能目录: %d' % len(report['missing_zip']))
    for d in report['missing_zip']:
        print('     ' + d)
    print('B. 孤儿/重复 zip: %d' % len(report['orphan_zips']))
    for z in report['orphan_zips']:
        print('     ' + z)
    print('C. 平铺式 zip: %d' % len(report['flat_zips']))
    for z in report['flat_zips'][:20]:
        print('     ' + z)
    print('D. 结构异常 zip: %d' % len(report['odd_zips']))
    for z, d in report['odd_zips']:
        print('     %s -> %s' % (z, d))
    print('E. 多 SKILL.md zip: %d' % len(report['multi_skill_zips']))
    for z, n in report['multi_skill_zips']:
        print('     %s (%d)' % (z, n))
    print('F. 同名重复: %d' % len(report['duplicates']))
    for b, v in report['duplicates'].items():
        print('     %s: %s' % (b, v))
    return 0


def cmd_sync_index(args):
    with io.open(args.source, encoding='utf-8') as f:
        src_lines = f.read().splitlines(keepends=True)
    with io.open(args.dest, encoding='utf-8') as f:
        dst_lines = f.read().splitlines(keepends=True)

    # 保留目标文件头部（标题 + 说明），直到 "全部可用技能" 行
    header = []
    for line in dst_lines:
        header.append(line)
        if line.startswith('全部可用技能'):
            break
    header.append('\n')

    # 正文 = 源文件从计数表（第 5 行）起
    body = src_lines[4:]

    def add_zip(m):
        path = m.group(1)
        if path.endswith('.zip'):
            return m.group(0)
        return '](./%s.zip)' % path

    body_text = re.sub(r'\]\(\./([^)]+?)\)', add_zip, ''.join(body))
    new = ''.join(header) + body_text

    if args.dry_run:
        print('头部行数: %d，正文行数: %d' % (len(header), len(body)))
        return 0
    with io.open(args.dest, 'w', encoding='utf-8', newline='') as f:
        f.write(new)
    print('已同步 %s' % args.dest)
    return 0


def cmd_verify(args):
    skill_dirs = iter_skill_dirs(args.skill_main)
    zips = {}
    for dirpath, _dirs, filenames in os.walk(args.dest):
        for fn in filenames:
            if fn.lower().endswith('.zip'):
                rel = posix(os.path.relpath(os.path.join(dirpath, fn), args.dest))
                zips[rel] = os.path.join(dirpath, fn)
    problems = []

    missing = [d for d in skill_dirs if (d + '.zip') not in zips]
    orphan = [z for z in zips if z[:-4] not in skill_dirs]
    flat = [z for z, zp in zips.items() if classify_zip(zp)[0] == 'flat']
    by_base = collections.defaultdict(list)
    for z in zips:
        by_base[os.path.basename(z)].append(z)
    dups = {b: v for b, v in by_base.items() if len(v) > 1}

    idx = os.path.join(args.dest, 'INDEX.md')
    if os.path.exists(idx):
        text = io.open(idx, encoding='utf-8').read()
        links = re.findall(r'\]\(\./([^)]+?\.zip)\)', text)
        unresolvable = [l for l in links if not os.path.exists(os.path.join(args.dest, l.replace('/', os.sep)))]
    else:
        links, unresolvable = [], ['INDEX.md 不存在']

    if missing:
        problems.append('缺 zip: %s' % missing)
    if orphan:
        problems.append('孤儿 zip: %s' % orphan)
    if flat:
        problems.append('仍有平铺式 zip: %d' % len(flat))
    if dups:
        problems.append('同名重复: %s' % dups)
    if unresolvable:
        problems.append('INDEX.md 死链: %s' % unresolvable[:10])

    print('技能目录 %d = zip %d | INDEX.md 链接 %d（死链 %d）'
          % (len(skill_dirs), len(zips), len(links), len(unresolvable)))
    if problems:
        print('发现问题 %d 项:' % len(problems))
        for p in problems:
            print('  - ' + p)
        return 1
    print('校验通过：目录、zip、INDEX.md 三方完全对齐，全部为包裹式，无重复。')
    return 0


# ---------- 主入口 ----------

def build_parser():
    p = argparse.ArgumentParser(prog='skill-tool', description='Skill-Hub 技能目录与导入包统一工具')
    p.add_argument('--skill-main', default=str(DEFAULT_SKILL_MAIN), help='skill-main 目录（默认仓库下 skill-main）')
    p.add_argument('--index', default=None, help='INDEX.md 路径（默认 <skill-main>/INDEX.md）')
    sub = p.add_subparsers(dest='command', required=True)

    sp = sub.add_parser('missing', help='找出未登记到 INDEX.md 的技能')
    sp.add_argument('--json', action='store_true', help='输出 JSON')
    sp.set_defaults(func=cmd_missing)

    sp = sub.add_parser('index-update', help='从 JSON 插入新技能条目到 INDEX.md 并更新计数')
    sp.add_argument('--entries', required=True, help='JSON 文件：[{path, description}]')
    sp.add_argument('--dry-run', action='store_true', help='只打印将要插入的内容')
    sp.set_defaults(func=cmd_index_update)

    sp = sub.add_parser('zip', help='按包裹式规范打包技能目录')
    sp.add_argument('--dest', default=str(DEFAULT_INPUT_ZIP), help='输出目录（默认 input-zip）')
    sp.add_argument('--all', dest='only_missing', action='store_false', default=True,
                    help='打包全部技能（默认只补缺失的 zip）')
    sp.add_argument('--force', action='store_true', help='即使 zip 已存在也重新打包')
    sp.add_argument('--dry-run', action='store_true')
    sp.set_defaults(func=cmd_zip)

    sp = sub.add_parser('rewrap', help='把平铺式 zip 规范为包裹式')
    sp.add_argument('--dir', default=str(DEFAULT_INPUT_ZIP))
    sp.add_argument('--dry-run', action='store_true')
    sp.set_defaults(func=cmd_rewrap)

    sp = sub.add_parser('audit', help='复核 input-zip 打包结构')
    sp.add_argument('--dir', default=str(DEFAULT_INPUT_ZIP))
    sp.add_argument('--json', action='store_true', help='输出 JSON 报告')
    sp.set_defaults(func=cmd_audit)

    sp = sub.add_parser('sync-index', help='同步 input-zip/INDEX.md（链接带 .zip）')
    sp.add_argument('--dest', default=str(DEFAULT_INPUT_ZIP / 'INDEX.md'))
    sp.add_argument('--dry-run', action='store_true')
    sp.set_defaults(func=cmd_sync_index)

    sp = sub.add_parser('verify', help='最终完整性校验')
    sp.add_argument('--dest', default=str(DEFAULT_INPUT_ZIP))
    sp.set_defaults(func=cmd_verify)
    return p


def main():
    args = build_parser().parse_args()
    if args.index is None:
        args.index = os.path.join(args.skill_main, 'INDEX.md')
    # sync-index 的 source 指向 skill-main/INDEX.md
    if args.command == 'sync-index':
        args.source = getattr(args, 'source', os.path.join(args.skill_main, 'INDEX.md'))
    return args.func(args)


if __name__ == '__main__':
    sys.exit(main())
