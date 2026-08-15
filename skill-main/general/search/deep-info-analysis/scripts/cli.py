"""
深度信息分析命令行工具
支持三层分析体系：快速响应层、标准分析层、深度研究层

用法：
    python -m scripts.cli interactive
    python -m scripts.cli quick --title "标题" --result "可疑" --basis "依据" --signal "信号" --suggestions "建议1,建议2"
    python -m scripts.cli standard --title "标题" [标准分析参数]
    python -m scripts.cli deep --title "标题" [深度分析参数]
    python -m scripts.cli evaluate-source --source-type "专业媒体" --reliability "长期准确" ...
    python -m scripts.cli factcheck --claim "待核查声明"
"""

import argparse
import json
import sys
import os
from typing import Optional

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from scripts.source_evaluator import SourceEvaluator, FactCheckHelper, CognitiveBiasChecker
from scripts.report_generator import AnalysisReportGenerator, AnalysisLevel, create_5why_chain


def evaluate_source(args):
    """评估信息源可信度"""
    evaluator = SourceEvaluator()
    
    result = evaluator.evaluate(
        source_type=args.source_type,
        reliability=args.reliability,
        independence=args.independence,
        transparency=args.transparency,
        timeliness=args.timeliness
    )
    
    report = evaluator.get_evaluation_report(result)
    print(report)
    
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"\n报告已保存至: {args.output}")


def create_factcheck_list(args):
    """创建事实核查清单"""
    helper = FactCheckHelper()
    checklist = helper.create_checklist(args.claim)
    report = helper.generate_checklist_report(args.claim, checklist)
    print(report)
    
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"\n清单已保存至: {args.output}")


def check_bias(args):
    """创建认知偏差检查清单"""
    checker = CognitiveBiasChecker()
    
    checklist = checker.create_checklist()
    report = checker.generate_checklist_report(checklist)
    print(report)
    
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"\n清单已保存至: {args.output}")


def generate_quick_report(args):
    """生成快速响应层报告"""
    generator = AnalysisReportGenerator()
    generator.set_analysis_level(AnalysisLevel.QUICK)
    
    suggestions = args.suggestions.split(',') if args.suggestions else []
    
    generator.set_quick_response(
        credibility_result=args.result,
        core_basis=args.basis,
        core_signal=args.signal,
        suggestions=suggestions
    )
    
    report = generator.generate_markdown_report(args.title)
    print(report)
    
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"\n报告已保存至: {args.output}")


def generate_standard_report(args):
    """生成标准分析层报告"""
    generator = AnalysisReportGenerator()
    generator.set_analysis_level(AnalysisLevel.STANDARD)
    
    credible_parts = args.credible_parts.split(',') if args.credible_parts else []
    suspicious_parts = args.suspicious_parts.split(',') if args.suspicious_parts else []
    verify_suggestions = args.verify_suggestions.split(',') if args.verify_suggestions else []
    key_actions = args.key_actions.split(',') if args.key_actions else []
    pitfalls = args.pitfalls.split(',') if args.pitfalls else []
    
    generator.set_credibility_analysis(
        result=args.credibility_result,
        credible_parts=credible_parts,
        suspicious_parts=suspicious_parts,
        verify_suggestions=verify_suggestions
    )
    
    if args.core_signal:
        generator.set_signal_identification(
            core_signal=args.core_signal,
            source_credibility=args.source_credibility or "中"
        )
    
    if args.social or args.economic or args.interest:
        generator.set_deep_causes(
            social=args.social or "",
            economic=args.economic or "",
            interest=args.interest or ""
        )
    
    if args.industry_benefit:
        generator.set_impact_analysis(
            industry_benefit=args.industry_benefit,
            industry_impact=args.industry_impact or "需观察",
            career_growth=args.career_growth or "需观察",
            career_decline=args.career_decline or "需观察",
            investment_opportunity=args.investment_opportunity or "需观察",
            investment_risk=args.investment_risk or "需观察"
        )
    
    if key_actions or pitfalls:
        generator.set_decision_guidance(
            timing=args.timing or "观望等待",
            risk_level=args.risk_level or "中",
            key_actions=key_actions,
            pitfalls=pitfalls
        )
    
    report = generator.generate_markdown_report(args.title)
    print(report)
    
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"\n报告已保存至: {args.output}")


def generate_deep_report(args):
    """生成深度研究层报告"""
    generator = AnalysisReportGenerator()
    generator.set_analysis_level(AnalysisLevel.DEEP)
    
    generator.set_basic_info(
        info_type=args.info_type,
        source=args.source,
        credibility=args.credibility,
        core_content=args.content
    )
    
    if args.spread_path:
        generator.set_spread_analysis(
            path=args.spread_path,
            key_nodes=args.key_nodes.split(',') if args.key_nodes else [],
            effects=args.spread_effects or ''
        )
    
    if args.iceberg_surface or args.iceberg_deep:
        generator.set_iceberg_analysis(
            surface=args.iceberg_surface or '',
            deep=args.iceberg_deep or ''
        )
    
    if args.problem and args.whys:
        whys = create_5why_chain(args.problem, args.whys.split('|'))
        generator.set_5why_analysis(args.problem, whys)
    
    report = generator.generate_markdown_report(args.title)
    print(report)
    
    if args.output:
        with open(args.output, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"\n报告已保存至: {args.output}")


def interactive_mode(args):
    """交互式分析模式"""
    print("=" * 60)
    print("深度信息分析工具 - 交互模式（支持三层分析体系）")
    print("=" * 60)
    
    print("\n【选择分析层级】")
    print("1. 快速响应层（5分钟内，真伪判断+立即建议）")
    print("2. 标准分析层（默认，真伪辨析+信号识别+深层动因+影响推演+决策指导）")
    print("3. 深度研究层（完整九章节报告，可引用学术术语）")
    
    level_input = input("请选择分析层级 (1-3，默认2): ").strip() or "2"
    
    generator = AnalysisReportGenerator()
    evaluator = SourceEvaluator()
    
    if level_input == "1":
        generator.set_analysis_level(AnalysisLevel.QUICK)
        interactive_quick_mode(generator)
    elif level_input == "2":
        generator.set_analysis_level(AnalysisLevel.STANDARD)
        interactive_standard_mode(generator, evaluator)
    else:
        generator.set_analysis_level(AnalysisLevel.DEEP)
        interactive_deep_mode(generator, evaluator)


def interactive_quick_mode(generator: AnalysisReportGenerator):
    """快速响应层交互模式"""
    print("\n" + "=" * 60)
    print("快速响应层分析")
    print("=" * 60)
    
    print("\n【真伪判断】")
    print("判断结果: 1-可信 2-可疑 3-虚假")
    result_map = {'1': '可信', '2': '可疑', '3': '虚假'}
    result_input = input("选择判断结果 (1-3): ").strip()
    credibility_result = result_map.get(result_input, '可疑')
    
    core_basis = input("核心依据（一句话说明判断理由）: ").strip()
    
    print("\n【核心信号】")
    core_signal = input("一句话概括核心内容（不超过30字）: ").strip()
    
    print("\n【立即建议】")
    suggestions = []
    for i in range(3):
        suggestion = input(f"建议{i+1}（直接回车结束）: ").strip()
        if not suggestion:
            break
        suggestions.append(suggestion)
    
    generator.set_quick_response(credibility_result, core_basis, core_signal, suggestions)
    
    print("\n" + "=" * 60)
    print("快速响应报告")
    print("=" * 60)
    
    report = generator.generate_markdown_report("信息快速响应")
    print(report)
    
    save_report(report)


def interactive_standard_mode(generator: AnalysisReportGenerator, evaluator: SourceEvaluator):
    """标准分析层交互模式"""
    print("\n" + "=" * 60)
    print("标准分析层分析")
    print("=" * 60)
    
    print("\n【第一步：真伪辨析】")
    print("判断结果: 1-可信 2-可疑 3-虚假")
    result_map = {'1': '可信', '2': '可疑', '3': '虚假'}
    result_input = input("选择判断结果 (1-3): ").strip()
    credibility_result = result_map.get(result_input, '可疑')
    
    print("\n可信部分（输入空行结束，最多3个）:")
    credible_parts = []
    for i in range(3):
        part = input(f"可信点{i+1}: ").strip()
        if not part:
            break
        credible_parts.append(part)
    
    print("\n可疑部分（输入空行结束，最多3个）:")
    suspicious_parts = []
    for i in range(3):
        part = input(f"疑点{i+1}: ").strip()
        if not part:
            break
        suspicious_parts.append(part)
    
    print("\n验证建议（输入空行结束，最多2个）:")
    verify_suggestions = []
    for i in range(2):
        suggestion = input(f"验证建议{i+1}: ").strip()
        if not suggestion:
            break
        verify_suggestions.append(suggestion)
    
    generator.set_credibility_analysis(credibility_result, credible_parts, suspicious_parts, verify_suggestions)
    
    print("\n【第二步：信号识别】")
    core_signal = input("核心信号（一句话概括，不超过30字）: ").strip()
    print("来源可信度: 1-高 2-中 3-低")
    cred_map = {'1': '高', '2': '中', '3': '低'}
    cred_input = input("选择来源可信度 (1-3): ").strip()
    source_credibility = cred_map.get(cred_input, '中')
    
    generator.set_signal_identification(core_signal, source_credibility)
    
    print("\n【第三步：深层动因】")
    social = input("社会层面（不超过30字）: ").strip()
    economic = input("经济层面（不超过30字）: ").strip()
    interest = input("利益层面（不超过30字）: ").strip()
    
    generator.set_deep_causes(social, economic, interest)
    
    print("\n【第四步：影响推演】")
    print("⚠️ 以下推演基于公开信息和逻辑分析，不构成投资建议")
    
    industry_benefit = input("受益领域 [→ 逻辑]: ").strip()
    industry_impact = input("受冲击领域 [→ 逻辑，需观察]: ").strip() or "需观察"
    career_growth = input("需求增长 [→ 原因]: ").strip()
    career_decline = input("需求减少 [→ 原因，需观察]: ").strip() or "需观察"
    investment_opportunity = input("机会领域 [→ 逻辑]: ").strip()
    investment_risk = input("风险领域 [→ 风险]: ").strip()
    
    generator.set_impact_analysis(
        industry_benefit, industry_impact,
        career_growth, career_decline,
        investment_opportunity, investment_risk
    )
    
    print("\n【第五步：决策指导】")
    print("行动时机: 1-立即行动 2-观望等待 3-保持现状")
    timing_map = {'1': '立即行动', '2': '观望等待', '3': '保持现状'}
    timing_input = input("选择行动时机 (1-3): ").strip()
    timing = timing_map.get(timing_input, '观望等待')
    
    print("风险等级: 1-高 2-中 3-低")
    risk_map = {'1': '高', '2': '中', '3': '低'}
    risk_input = input("选择风险等级 (1-3): ").strip()
    risk_level = risk_map.get(risk_input, '中')
    
    print("\n关键行动（输入空行结束，最多3个）:")
    key_actions = []
    for i in range(3):
        action = input(f"行动{i+1}: ").strip()
        if not action:
            break
        key_actions.append(action)
    
    print("\n避坑提示（输入空行结束，最多3个）:")
    pitfalls = []
    for i in range(3):
        pitfall = input(f"避坑提示{i+1}: ").strip()
        if not pitfall:
            break
        pitfalls.append(pitfall)
    
    generator.set_decision_guidance(timing, risk_level, key_actions, pitfalls)
    
    print("\n" + "=" * 60)
    print("标准分析报告")
    print("=" * 60)
    
    report = generator.generate_markdown_report("热点事件深度分析")
    print(report)
    
    save_report(report)


def interactive_deep_mode(generator: AnalysisReportGenerator, evaluator: SourceEvaluator):
    """深度研究层交互模式"""
    print("\n" + "=" * 60)
    print("深度研究层分析")
    print("=" * 60)
    
    print("\n【第一步：基本信息】")
    info_type = input("信息类型 (新闻/宣传/舆论/其他): ").strip() or "新闻"
    source = input("信息来源: ").strip()
    core_content = input("核心内容: ").strip()
    
    print("\n【第二步：信息源评估】")
    print("来源类型: 1-官方机构 2-专业媒体 3-自媒体 4-匿名来源 5-社交媒体")
    source_type_map = {
        '1': '官方机构', '2': '专业媒体', '3': '自媒体', 
        '4': '匿名来源', '5': '社交媒体'
    }
    source_type_input = input("选择来源类型 (1-5): ").strip()
    source_type = source_type_map.get(source_type_input, '自媒体')
    
    print("可靠性: 1-长期准确 2-偶有错误 3-频繁出错 4-无记录")
    reliability_map = {'1': '长期准确', '2': '偶有错误', '3': '频繁出错', '4': '无记录'}
    reliability_input = input("选择可靠性 (1-4): ").strip()
    reliability = reliability_map.get(reliability_input, '无记录')
    
    print("独立性: 1-完全独立 2-部分关联 3-明显利益相关")
    independence_map = {'1': '完全独立', '2': '部分关联', '3': '明显利益相关'}
    independence_input = input("选择独立性 (1-3): ").strip()
    independence = independence_map.get(independence_input, '部分关联')
    
    print("透明性: 1-完全公开 2-部分公开 3-不透明")
    transparency_map = {'1': '完全公开', '2': '部分公开', '3': '不透明'}
    transparency_input = input("选择透明性 (1-3): ").strip()
    transparency = transparency_map.get(transparency_input, '部分公开')
    
    print("时效性: 1-最新发布 2-近期 3-较旧 4-过时")
    timeliness_map = {'1': '最新发布', '2': '近期', '3': '较旧', '4': '过时'}
    timeliness_input = input("选择时效性 (1-4): ").strip()
    timeliness = timeliness_map.get(timeliness_input, '近期')
    
    evaluation = evaluator.evaluate(source_type, reliability, independence, transparency, timeliness)
    credibility = evaluation.credibility_level.value
    
    generator.set_basic_info(info_type, source, credibility, core_content)
    
    print("\n【第三步：传播分析】")
    spread_path = input("传播路径描述 (可选，按回车跳过): ").strip()
    if spread_path:
        key_nodes_input = input("关键传播节点 (用逗号分隔): ").strip()
        key_nodes = [n.strip() for n in key_nodes_input.split(',') if n.strip()]
        spread_effects = input("传播效果: ").strip()
        generator.set_spread_analysis(spread_path, key_nodes, spread_effects)
    
    print("\n【第四步：深层解读】")
    iceberg_surface = input("表面信息 (可见的现象、言行): ").strip()
    iceberg_deep = input("深层信息 (隐藏的动机、利益关系): ").strip()
    if iceberg_surface or iceberg_deep:
        generator.set_iceberg_analysis(iceberg_surface or '', iceberg_deep or '')
    
    print("\n【第五步：根因分析 (5Why)】")
    problem = input("核心问题: ").strip()
    if problem:
        print("请依次输入5个为什么的回答 (每行一个，空行结束):")
        whys = []
        for i in range(5):
            answer = input(f"Why {i+1}: ").strip()
            if not answer:
                break
            whys.append(answer)
        if whys:
            generator.set_5why_analysis(problem, create_5why_chain(problem, whys))
    
    print("\n【第六步：结论】")
    core_conclusion = input("核心结论: ").strip()
    confidence = input("置信度 (高/中/低): ").strip() or "中"
    limitations = input("局限性说明: ").strip()
    recommendations = input("后续建议: ").strip()
    
    generator.set_conclusion(core_conclusion, confidence, limitations or '暂无', recommendations or '暂无')
    
    generator.set_sources([source], ['议程设置理论', '框架理论', '沉默的螺旋理论'])
    
    print("\n" + "=" * 60)
    print("深度研究报告")
    print("=" * 60)
    
    report = generator.generate_markdown_report(f"{info_type}深度分析报告")
    print(report)
    
    save_report(report)


def save_report(report: str):
    """保存报告"""
    save = input("\n是否保存报告? (y/n): ").strip().lower()
    if save == 'y':
        filename = input("保存文件名 (默认: analysis_report.md): ").strip() or "analysis_report.md"
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(report)
        print(f"报告已保存至: {filename}")


def main():
    parser = argparse.ArgumentParser(
        description='深度信息分析命令行工具（支持三层分析体系）',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  # 交互式分析
  python -m scripts.cli interactive
  
  # 快速响应层报告
  python -m scripts.cli quick --title "标题" --result "可疑" --basis "依据" --signal "信号" --suggestions "建议1,建议2"
  
  # 标准分析层报告
  python -m scripts.cli standard --title "标题" --credibility-result "可疑" --credible-parts "可信点1,可信点2" --suspicious-parts "疑点1"
  
  # 深度研究层报告
  python -m scripts.cli deep --info-type "新闻" --source "来源" --credibility "高" --content "内容"
  
  # 评估信息源
  python -m scripts.cli evaluate-source --source-type "专业媒体" --reliability "长期准确" --independence "部分关联" --transparency "部分公开" --timeliness "最新发布"
        """
    )
    
    subparsers = parser.add_subparsers(dest='command', help='可用命令')
    
    parser_interactive = subparsers.add_parser('interactive', help='交互式分析模式')
    parser_interactive.set_defaults(func=interactive_mode)
    
    parser_quick = subparsers.add_parser('quick', help='生成快速响应层报告')
    parser_quick.add_argument('--title', default='信息快速响应', help='报告标题')
    parser_quick.add_argument('--result', required=True, choices=['可信', '可疑', '虚假'], help='判断结果')
    parser_quick.add_argument('--basis', required=True, help='核心依据')
    parser_quick.add_argument('--signal', required=True, help='核心信号')
    parser_quick.add_argument('--suggestions', help='立即建议（逗号分隔）')
    parser_quick.add_argument('--output', help='输出文件路径')
    parser_quick.set_defaults(func=generate_quick_report)
    
    parser_standard = subparsers.add_parser('standard', help='生成标准分析层报告')
    parser_standard.add_argument('--title', default='热点事件深度分析', help='报告标题')
    parser_standard.add_argument('--credibility-result', required=True, choices=['可信', '可疑', '虚假'], help='判断结果')
    parser_standard.add_argument('--credible-parts', help='可信部分（逗号分隔）')
    parser_standard.add_argument('--suspicious-parts', help='可疑部分（逗号分隔）')
    parser_standard.add_argument('--verify-suggestions', help='验证建议（逗号分隔）')
    parser_standard.add_argument('--core-signal', help='核心信号')
    parser_standard.add_argument('--source-credibility', help='来源可信度')
    parser_standard.add_argument('--social', help='社会层面动因')
    parser_standard.add_argument('--economic', help='经济层面动因')
    parser_standard.add_argument('--interest', help='利益层面动因')
    parser_standard.add_argument('--industry-benefit', help='受益领域')
    parser_standard.add_argument('--industry-impact', help='受冲击领域')
    parser_standard.add_argument('--career-growth', help='需求增长领域')
    parser_standard.add_argument('--career-decline', help='需求减少领域')
    parser_standard.add_argument('--investment-opportunity', help='投资机会领域')
    parser_standard.add_argument('--investment-risk', help='投资风险领域')
    parser_standard.add_argument('--timing', help='行动时机')
    parser_standard.add_argument('--risk-level', help='风险等级')
    parser_standard.add_argument('--key-actions', help='关键行动（逗号分隔）')
    parser_standard.add_argument('--pitfalls', help='避坑提示（逗号分隔）')
    parser_standard.add_argument('--output', help='输出文件路径')
    parser_standard.set_defaults(func=generate_standard_report)
    
    parser_deep = subparsers.add_parser('deep', help='生成深度研究层报告')
    parser_deep.add_argument('--title', default='热点事件深度分析报告', help='报告标题')
    parser_deep.add_argument('--info-type', required=True, help='信息类型')
    parser_deep.add_argument('--source', required=True, help='信息来源')
    parser_deep.add_argument('--credibility', required=True, help='来源可信度')
    parser_deep.add_argument('--content', required=True, help='核心内容')
    parser_deep.add_argument('--spread-path', help='传播路径')
    parser_deep.add_argument('--key-nodes', help='关键传播节点 (逗号分隔)')
    parser_deep.add_argument('--spread-effects', help='传播效果')
    parser_deep.add_argument('--iceberg-surface', help='表面信息')
    parser_deep.add_argument('--iceberg-deep', help='深层信息')
    parser_deep.add_argument('--problem', help='核心问题 (5Why)')
    parser_deep.add_argument('--whys', help='5Why回答 (用|分隔)')
    parser_deep.add_argument('--output', help='输出文件路径')
    parser_deep.set_defaults(func=generate_deep_report)
    
    parser_eval = subparsers.add_parser('evaluate-source', help='评估信息源可信度')
    parser_eval.add_argument('--source-type', required=True, help='来源类型')
    parser_eval.add_argument('--reliability', required=True, help='可靠性')
    parser_eval.add_argument('--independence', required=True, help='独立性')
    parser_eval.add_argument('--transparency', required=True, help='透明性')
    parser_eval.add_argument('--timeliness', required=True, help='时效性')
    parser_eval.add_argument('--output', help='输出文件路径')
    parser_eval.set_defaults(func=evaluate_source)
    
    parser_factcheck = subparsers.add_parser('factcheck', help='创建事实核查清单')
    parser_factcheck.add_argument('--claim', required=True, help='待核查的声明')
    parser_factcheck.add_argument('--output', help='输出文件路径')
    parser_factcheck.set_defaults(func=create_factcheck_list)
    
    parser_bias = subparsers.add_parser('check-bias', help='创建认知偏差检查清单')
    parser_bias.add_argument('--output', help='输出文件路径')
    parser_bias.set_defaults(func=check_bias)
    
    args = parser.parse_args()
    
    if args.command is None:
        parser.print_help()
        sys.exit(1)
    
    args.func(args)


if __name__ == '__main__':
    main()
