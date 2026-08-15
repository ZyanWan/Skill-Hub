"""
信息源可信度评估工具
用于评估信息源的可靠性
"""

from typing import Dict, List, Tuple
from dataclasses import dataclass
from enum import Enum


class CredibilityLevel(Enum):
    """可信度等级"""
    HIGH = "高"
    MEDIUM = "中"
    LOW = "低"
    UNKNOWN = "未知"


class SourceType(Enum):
    """信息源类型"""
    OFFICIAL = "官方机构"
    PROFESSIONAL_MEDIA = "专业媒体"
    SELF_MEDIA = "自媒体"
    ANONYMOUS = "匿名来源"
    SOCIAL_MEDIA = "社交媒体"


@dataclass
class SourceEvaluation:
    """信息源评估结果"""
    authority: str
    reliability: str
    independence: str
    transparency: str
    timeliness: str
    overall_score: float
    credibility_level: CredibilityLevel


class SourceEvaluator:
    """信息源评估器"""
    
    def __init__(self):
        self.evaluation_criteria = {
            'authority': {
                'weights': {
                    '官方机构': 5,
                    '专业媒体': 4,
                    '自媒体': 2,
                    '匿名来源': 1,
                    '社交媒体': 2
                },
                'description': '信息源是否具有专业资质'
            },
            'reliability': {
                'weights': {
                    '长期准确': 5,
                    '偶有错误': 3,
                    '频繁出错': 1,
                    '无记录': 2
                },
                'description': '信息源的历史记录如何'
            },
            'independence': {
                'weights': {
                    '完全独立': 5,
                    '部分关联': 3,
                    '明显利益相关': 1
                },
                'description': '信息源是否存在利益冲突'
            },
            'transparency': {
                'weights': {
                    '完全公开': 5,
                    '部分公开': 3,
                    '不透明': 1
                },
                'description': '信息源的方法和数据是否公开'
            },
            'timeliness': {
                'weights': {
                    '最新发布': 5,
                    '近期': 4,
                    '较旧': 2,
                    '过时': 1
                },
                'description': '信息是否过时'
            }
        }
    
    def evaluate(self, source_type: str, reliability: str, independence: str,
                 transparency: str, timeliness: str) -> SourceEvaluation:
        """评估信息源"""
        scores = {}
        
        scores['authority'] = self.evaluation_criteria['authority']['weights'].get(source_type, 2)
        scores['reliability'] = self.evaluation_criteria['reliability']['weights'].get(reliability, 2)
        scores['independence'] = self.evaluation_criteria['independence']['weights'].get(independence, 2)
        scores['transparency'] = self.evaluation_criteria['transparency']['weights'].get(transparency, 2)
        scores['timeliness'] = self.evaluation_criteria['timeliness']['weights'].get(timeliness, 2)
        
        total_score = sum(scores.values())
        max_score = 25
        overall_score = (total_score / max_score) * 100
        
        if overall_score >= 80:
            credibility_level = CredibilityLevel.HIGH
        elif overall_score >= 50:
            credibility_level = CredibilityLevel.MEDIUM
        elif overall_score > 0:
            credibility_level = CredibilityLevel.LOW
        else:
            credibility_level = CredibilityLevel.UNKNOWN
        
        return SourceEvaluation(
            authority=f"{scores['authority']}/5",
            reliability=f"{scores['reliability']}/5",
            independence=f"{scores['independence']}/5",
            transparency=f"{scores['transparency']}/5",
            timeliness=f"{scores['timeliness']}/5",
            overall_score=overall_score,
            credibility_level=credibility_level
        )
    
    def get_evaluation_report(self, evaluation: SourceEvaluation) -> str:
        """生成评估报告"""
        report = f"""## 信息源可信度评估报告

### 五维评估结果

| 维度 | 评分 | 说明 |
|------|------|------|
| **权威性** | {evaluation.authority} | 信息源的专业资质 |
| **可靠性** | {evaluation.reliability} | 历史记录情况 |
| **独立性** | {evaluation.independence} | 利益冲突情况 |
| **透明性** | {evaluation.transparency} | 方法和数据公开程度 |
| **时效性** | {evaluation.timeliness} | 信息新鲜程度 |

### 综合评估

- **总体得分**：{evaluation.overall_score:.1f}%
- **可信度等级**：{evaluation.credibility_level.value}

### 建议

"""
        if evaluation.credibility_level == CredibilityLevel.HIGH:
            report += "- 信息源可信度高，可作为主要参考来源\n"
            report += "- 建议与其他权威来源进行交叉验证\n"
        elif evaluation.credibility_level == CredibilityLevel.MEDIUM:
            report += "- 信息源可信度中等，需要谨慎对待\n"
            report += "- 建议多方核实，寻找更权威的来源\n"
        else:
            report += "- 信息源可信度较低，不建议作为主要依据\n"
            report += "- 需要寻找更可靠的来源进行核实\n"
        
        return report


class FactCheckHelper:
    """事实核查辅助工具"""
    
    def __init__(self):
        self.check_methods = [
            '查找原始出处',
            '多源交叉验证',
            '权威数据核实',
            '逻辑一致性检验',
            '专家意见参考'
        ]
    
    def create_checklist(self, claim: str) -> List[Dict[str, str]]:
        """创建事实核查清单"""
        checklist = []
        for method in self.check_methods:
            checklist.append({
                'method': method,
                'status': '待核查',
                'result': '',
                'notes': ''
            })
        return checklist
    
    def generate_checklist_report(self, claim: str, checklist: List[Dict[str, str]]) -> str:
        """生成核查清单报告"""
        report = f"""## 事实核查清单

**核查声明**：{claim}

| 核查方法 | 状态 | 结果 | 备注 |
|----------|------|------|------|
"""
        for item in checklist:
            report += f"| {item['method']} | {item['status']} | {item['result']} | {item['notes']} |\n"
        
        return report


class CognitiveBiasChecker:
    """认知偏差检查辅助工具"""
    
    def __init__(self):
        self.bias_types = {
            'confirmation_bias': {
                'name': '确认偏误',
                'description': '只呈现支持某观点的证据',
                'checklist': ['是否选择性引用证据?', '是否忽略反面证据?', '是否强化既有观点?']
            },
            'anchoring_effect': {
                'name': '锚定效应',
                'description': '用特定信息"锚定"判断',
                'checklist': ['是否存在先入为主?', '第一印象是否主导判断?', '调整幅度是否不足?']
            },
            'framing_effect': {
                'name': '框架效应',
                'description': '同一信息被不同方式表述',
                'checklist': ['是否使用正面/负面框架?', '是否有得失表述差异?', '是否使用情绪化语言?']
            },
            'availability_heuristic': {
                'name': '可得性启发',
                'description': '用易得案例代表整体',
                'checklist': ['是否以偏概全?', '典型案例是否被放大?', '是否忽视统计数据?']
            },
            'survivorship_bias': {
                'name': '幸存者偏差',
                'description': '只关注成功/可见案例',
                'checklist': ['是否忽略失败案例?', '是否选择性呈现?', '结论是否存在偏差?']
            },
            'attribution_bias': {
                'name': '归因偏差',
                'description': '归因不合理',
                'checklist': ['是否存在基本归因错误?', '是否有自利归因?', '是否忽视情境因素?']
            }
        }
    
    def create_checklist(self) -> List[Dict[str, str]]:
        """创建认知偏差检查清单"""
        checklist = []
        for bias_id, bias_info in self.bias_types.items():
            for question in bias_info['checklist']:
                checklist.append({
                    'bias': bias_info['name'],
                    'question': question,
                    'status': '待检查',
                    'notes': ''
                })
        return checklist
    
    def generate_checklist_report(self, checklist: List[Dict[str, str]] = None) -> str:
        """生成偏差检查清单报告"""
        if checklist is None:
            checklist = self.create_checklist()
        
        report = "## 认知偏差检查清单\n\n"
        report += "| 偏差类型 | 检查问题 | 状态 | 备注 |\n"
        report += "|----------|----------|------|------|\n"
        
        for item in checklist:
            report += f"| {item['bias']} | {item['question']} | {item['status']} | {item['notes']} |\n"
        
        return report


if __name__ == "__main__":
    evaluator = SourceEvaluator()
    
    evaluation = evaluator.evaluate(
        source_type="专业媒体",
        reliability="长期准确",
        independence="部分关联",
        transparency="部分公开",
        timeliness="最新发布"
    )
    
    print("信息源可信度评估工具已加载")
    print(f"示例评估结果：{evaluation.credibility_level.value}")
    print(f"总体得分：{evaluation.overall_score:.1f}%")
