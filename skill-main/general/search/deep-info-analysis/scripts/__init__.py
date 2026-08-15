"""
深度信息分析工具包
提供信息源评估、报告生成、认知偏差检查等功能
"""

from .source_evaluator import (
    SourceEvaluator,
    SourceEvaluation,
    CredibilityLevel,
    SourceType,
    FactCheckHelper,
    CognitiveBiasChecker
)

from .report_generator import (
    AnalysisReportGenerator,
    create_5why_chain,
    calculate_credibility_score
)

from .cli import main as cli_main

__all__ = [
    'SourceEvaluator',
    'SourceEvaluation',
    'CredibilityLevel',
    'SourceType',
    'FactCheckHelper',
    'CognitiveBiasChecker',
    'AnalysisReportGenerator',
    'create_5why_chain',
    'calculate_credibility_score',
    'cli_main'
]

__version__ = '1.2.0'
