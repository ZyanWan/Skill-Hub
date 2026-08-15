"""
深度信息分析报告生成器
支持三层分析体系：快速响应层、标准分析层、深度研究层
"""

from datetime import datetime
from typing import Dict, List, Optional
from enum import Enum
import json


class AnalysisLevel(Enum):
    """分析层级"""
    QUICK = "快速响应层"
    STANDARD = "标准分析层"
    DEEP = "深度研究层"


class CredibilityResult(Enum):
    """真伪判断结果"""
    CREDIBLE = "可信"
    SUSPICIOUS = "可疑"
    FALSE = "虚假"


class AnalysisReportGenerator:
    """深度信息分析报告生成器"""
    
    def __init__(self):
        self.report_data = {}
        self.timestamp = datetime.now().strftime("%Y年%m月%d日 %H:%M:%S")
        self.analysis_level = AnalysisLevel.STANDARD
    
    def set_analysis_level(self, level: AnalysisLevel):
        """设置分析层级"""
        self.analysis_level = level
    
    def set_basic_info(self, info_type: str, source: str, credibility: str, core_content: str):
        """设置基本信息"""
        self.report_data['basic_info'] = {
            'info_type': info_type,
            'source': source,
            'credibility': credibility,
            'core_content': core_content
        }
    
    def set_credibility_analysis(self, result: str, credible_parts: List[str], 
                                  suspicious_parts: List[str], verify_suggestions: List[str]):
        """设置真伪辨析（标准分析层）"""
        self.report_data['credibility_analysis'] = {
            'result': result,
            'credible_parts': credible_parts,
            'suspicious_parts': suspicious_parts,
            'verify_suggestions': verify_suggestions
        }
    
    def set_signal_identification(self, core_signal: str, source_credibility: str):
        """设置信号识别（标准分析层）"""
        self.report_data['signal_identification'] = {
            'core_signal': core_signal,
            'source_credibility': source_credibility
        }
    
    def set_deep_causes(self, social: str, economic: str, interest: str):
        """设置深层动因（标准分析层）"""
        self.report_data['deep_causes'] = {
            'social': social,
            'economic': economic,
            'interest': interest
        }
    
    def set_impact_analysis(self, industry_benefit: str, industry_impact: str,
                           career_growth: str, career_decline: str,
                           investment_opportunity: str, investment_risk: str):
        """设置影响推演（标准分析层）"""
        self.report_data['impact_analysis'] = {
            'industry_benefit': industry_benefit,
            'industry_impact': industry_impact,
            'career_growth': career_growth,
            'career_decline': career_decline,
            'investment_opportunity': investment_opportunity,
            'investment_risk': investment_risk
        }
    
    def set_decision_guidance(self, timing: str, risk_level: str, 
                              key_actions: List[str], pitfalls: List[str]):
        """设置决策指导（标准分析层）"""
        self.report_data['decision_guidance'] = {
            'timing': timing,
            'risk_level': risk_level,
            'key_actions': key_actions,
            'pitfalls': pitfalls
        }
    
    def set_quick_response(self, credibility_result: str, core_basis: str,
                          core_signal: str, suggestions: List[str]):
        """设置快速响应（快速响应层）"""
        self.report_data['quick_response'] = {
            'credibility_result': credibility_result,
            'core_basis': core_basis,
            'core_signal': core_signal,
            'suggestions': suggestions
        }
    
    def set_spread_analysis(self, path: str, key_nodes: List[str], effects: str):
        """设置传播分析（深度研究层）"""
        self.report_data['spread_analysis'] = {
            'path': path,
            'key_nodes': key_nodes,
            'effects': effects
        }
    
    def set_iceberg_analysis(self, surface: str, deep: str):
        """设置冰山模型分析（深度研究层）"""
        self.report_data['iceberg_analysis'] = {
            'surface': surface,
            'deep': deep
        }
    
    def set_5why_analysis(self, problem: str, whys: List[Dict[str, str]]):
        """设置5Why根因分析（深度研究层）"""
        self.report_data['5why_analysis'] = {
            'problem': problem,
            'whys': whys
        }
    
    def set_5m1e_analysis(self, man: str, machine: str, material: str, 
                          method: str, environment: str, measurement: str):
        """设置5M1E多维度分析（深度研究层）"""
        self.report_data['5m1e_analysis'] = {
            'man': man,
            'machine': machine,
            'material': material,
            'method': method,
            'environment': environment,
            'measurement': measurement
        }
    
    def set_stakeholders(self, stakeholders: List[Dict[str, str]]):
        """设置利益相关者分析（深度研究层）"""
        self.report_data['stakeholders'] = stakeholders
    
    def set_theory_analysis(self, agenda_setting: str, framing: str, other: str):
        """设置理论框架解读（深度研究层）"""
        self.report_data['theory_analysis'] = {
            'agenda_setting': agenda_setting,
            'framing': framing,
            'other': other
        }
    
    def set_cognitive_bias(self, info_bias: str, audience_bias: str):
        """设置认知偏差检查（深度研究层）"""
        self.report_data['cognitive_bias'] = {
            'info_bias': info_bias,
            'audience_bias': audience_bias
        }
    
    def set_risk_assessment(self, authenticity_risk: str, public_opinion_risk: str, other_risks: str):
        """设置风险评估（深度研究层）"""
        self.report_data['risk_assessment'] = {
            'authenticity_risk': authenticity_risk,
            'public_opinion_risk': public_opinion_risk,
            'other_risks': other_risks
        }
    
    def set_conclusion(self, core_conclusion: str, confidence: str, 
                       limitations: str, recommendations: str):
        """设置结论与建议"""
        self.report_data['conclusion'] = {
            'core_conclusion': core_conclusion,
            'confidence': confidence,
            'limitations': limitations,
            'recommendations': recommendations
        }
    
    def set_sources(self, info_sources: List[str], theories: List[str]):
        """设置附录信息"""
        self.report_data['appendix'] = {
            'info_sources': info_sources,
            'theories': theories
        }
    
    def generate_quick_response_report(self, title: str = "信息快速响应") -> str:
        """生成快速响应层报告"""
        report = f"""# {title}

> 分析时间：{self.timestamp}

"""
        
        if 'quick_response' in self.report_data:
            qr = self.report_data['quick_response']
            report += f"""## 真伪判断
- 判断结果：{qr['credibility_result']}
- 核心依据：{qr['core_basis']}

## 核心信号
- {qr['core_signal']}

## 立即建议
"""
            for i, suggestion in enumerate(qr['suggestions'], 1):
                report += f"{i}. {suggestion}\n"
        
        return report
    
    def generate_standard_analysis_report(self, title: str = "热点事件深度分析") -> str:
        """生成标准分析层报告"""
        report = f"""# {title}

> 分析时间：{self.timestamp}

"""
        
        if 'credibility_analysis' in self.report_data:
            ca = self.report_data['credibility_analysis']
            report += f"""## 🔍 真伪辨析
- 判断结果：{ca['result']}
- 可信部分：
"""
            for part in ca['credible_parts'][:3]:
                report += f"  - {part}\n"
            report += "- 可疑部分：\n"
            for part in ca['suspicious_parts'][:3]:
                report += f"  - {part}\n"
            report += "- 验证建议：\n"
            for suggestion in ca['verify_suggestions'][:2]:
                report += f"  - {suggestion}\n"
            report += "\n"
        
        if 'signal_identification' in self.report_data:
            si = self.report_data['signal_identification']
            report += f"""## 📡 信号识别
- 核心信号：{si['core_signal']}
- 来源可信度：{si['source_credibility']}

"""
        
        if 'deep_causes' in self.report_data:
            dc = self.report_data['deep_causes']
            report += f"""## 🧐 深层动因
1. 社会层面：{dc['social']}
2. 经济层面：{dc['economic']}
3. 利益层面：{dc['interest']}

"""
        
        if 'impact_analysis' in self.report_data:
            ia = self.report_data['impact_analysis']
            report += f"""## 📊 影响推演
⚠️ 以下推演基于公开信息和逻辑分析，不构成投资建议

**对行业**：{ia['industry_benefit']}；{ia['industry_impact']}

**对职业**：{ia['career_growth']}；{ia['career_decline']}

**对投资**：{ia['investment_opportunity']}；{ia['investment_risk']}

"""
        
        if 'decision_guidance' in self.report_data:
            dg = self.report_data['decision_guidance']
            report += f"""## 🎯 决策指导

**行动时机**：{dg['timing']}

**风险等级**：{dg['risk_level']}

**关键行动**：
"""
            for i, action in enumerate(dg['key_actions'], 1):
                report += f"{i}. {action}\n"
            report += f"""
**避坑提示**：
"""
            for pitfall in dg['pitfalls']:
                report += f"- {pitfall}\n"
        
        return report
    
    def generate_deep_research_report(self, title: str = "热点事件深度分析报告") -> str:
        """生成深度研究层报告"""
        report = f"""# {title}

> 分析时间：{self.timestamp}

"""
        
        if 'basic_info' in self.report_data:
            info = self.report_data['basic_info']
            report += f"""## 一、信息概述
- **信息类型**：{info['info_type']}
- **信息来源**：{info['source']}
- **来源可信度**：{info['credibility']}
- **核心内容**：{info['core_content']}

"""
        
        if 'spread_analysis' in self.report_data:
            spread = self.report_data['spread_analysis']
            report += f"""## 二、传播分析
### 2.1 传播路径
{spread['path']}

### 2.2 关键传播节点
{chr(10).join(f'- {node}' for node in spread['key_nodes'])}

### 2.3 传播效果
{spread['effects']}

"""
        
        if 'iceberg_analysis' in self.report_data:
            iceberg = self.report_data['iceberg_analysis']
            report += f"""## 三、深层解读
### 3.1 冰山模型分析
- **表面信息**：{iceberg['surface']}
- **深层信息**：{iceberg['deep']}

"""
        
        if '5why_analysis' in self.report_data:
            why = self.report_data['5why_analysis']
            report += f"""### 3.2 根因分析（5Why）
**核心问题**：{why['problem']}

"""
            for i, w in enumerate(why['whys'], 1):
                report += f"- Why {i}：{w['question']} → {w['answer']}\n"
            report += "\n"
        
        if '5m1e_analysis' in self.report_data:
            m1e = self.report_data['5m1e_analysis']
            report += f"""### 3.3 多维度分析（5M1E）
| 维度 | 分析内容 |
|------|----------|
| **人（Man）** | {m1e['man']} |
| **机（Machine）** | {m1e['machine']} |
| **料（Material）** | {m1e['material']} |
| **法（Method）** | {m1e['method']} |
| **环（Environment）** | {m1e['environment']} |
| **测（Measurement）** | {m1e['measurement']} |

"""
        
        if 'stakeholders' in self.report_data:
            report += """## 四、利益相关者分析
| 利益相关者 | 利益诉求 | 可能行动 |
|------------|----------|----------|
"""
            for s in self.report_data['stakeholders']:
                report += f"| {s['name']} | {s['interest']} | {s['action']} |\n"
            report += "\n"
        
        if 'theory_analysis' in self.report_data:
            theory = self.report_data['theory_analysis']
            report += f"""## 五、理论框架解读
### 5.1 议程设置分析
{theory['agenda_setting']}

### 5.2 框架分析
{theory['framing']}

### 5.3 其他理论应用
{theory['other']}

"""
        
        if 'cognitive_bias' in self.report_data:
            bias = self.report_data['cognitive_bias']
            report += f"""## 六、认知偏差检查
### 6.1 信息本身存在的偏差
{bias['info_bias']}

### 6.2 受众可能的认知偏差
{bias['audience_bias']}

"""
        
        if 'risk_assessment' in self.report_data:
            risk = self.report_data['risk_assessment']
            report += f"""## 七、风险评估
### 7.1 信息真实性风险
{risk['authenticity_risk']}

### 7.2 舆论风险
{risk['public_opinion_risk']}

### 7.3 其他风险
{risk['other_risks']}

"""
        
        if 'conclusion' in self.report_data:
            conc = self.report_data['conclusion']
            report += f"""## 八、结论与建议
### 8.1 核心结论
{conc['core_conclusion']}

### 8.2 置信度评估
{conc['confidence']}

### 8.3 局限性说明
{conc['limitations']}

### 8.4 后续建议
{conc['recommendations']}

"""
        
        if 'appendix' in self.report_data:
            app = self.report_data['appendix']
            report += """## 九、附录
### 9.1 信息来源列表
"""
            for src in app['info_sources']:
                report += f"- {src}\n"
            report += "\n### 9.2 参考理论\n"
            for theory in app['theories']:
                report += f"- {theory}\n"
        
        return report
    
    def generate_markdown_report(self, title: str = "热点事件深度分析报告") -> str:
        """根据分析层级生成对应报告"""
        if self.analysis_level == AnalysisLevel.QUICK:
            return self.generate_quick_response_report(title)
        elif self.analysis_level == AnalysisLevel.STANDARD:
            return self.generate_standard_analysis_report(title)
        else:
            return self.generate_deep_research_report(title)
    
    def generate_json_report(self) -> str:
        """生成JSON格式报告"""
        self.report_data['timestamp'] = self.timestamp
        self.report_data['analysis_level'] = self.analysis_level.value
        return json.dumps(self.report_data, ensure_ascii=False, indent=2)


def create_5why_chain(problem: str, answers: List[str]) -> List[Dict[str, str]]:
    """创建5Why分析链"""
    whys = []
    current_question = problem
    for i, answer in enumerate(answers):
        whys.append({
            'question': current_question,
            'answer': answer
        })
        current_question = answer
    return whys


def calculate_credibility_score(factors: Dict[str, int]) -> Dict[str, str]:
    """计算信息源可信度评分"""
    total = sum(factors.values())
    max_score = len(factors) * 5
    
    score_percentage = (total / max_score) * 100
    
    if score_percentage >= 80:
        level = "高"
        description = "信息源权威可靠，历史记录良好，具有较高的独立性和透明性"
    elif score_percentage >= 60:
        level = "中"
        description = "信息源基本可靠，但存在一定的局限性，需要交叉验证"
    else:
        level = "低"
        description = "信息源可靠性存疑，需要谨慎对待，建议多方核实"
    
    return {
        'level': level,
        'score': f"{score_percentage:.1f}%",
        'description': description
    }


if __name__ == "__main__":
    generator = AnalysisReportGenerator()
    
    generator.set_basic_info(
        info_type="新闻",
        source="某主流媒体官方账号",
        credibility="高",
        core_content="某地发生重大事件，引发社会广泛关注"
    )
    
    print("深度信息分析报告生成器已加载（支持三层分析体系）")
    print("可用分析层级：")
    print("- AnalysisLevel.QUICK: 快速响应层")
    print("- AnalysisLevel.STANDARD: 标准分析层（默认）")
    print("- AnalysisLevel.DEEP: 深度研究层")
    print("\n快速响应层方法：")
    print("- set_quick_response(): 设置快速响应内容")
    print("- generate_quick_response_report(): 生成快速响应报告")
    print("\n标准分析层方法：")
    print("- set_credibility_analysis(): 设置真伪辨析")
    print("- set_signal_identification(): 设置信号识别")
    print("- set_deep_causes(): 设置深层动因")
    print("- set_impact_analysis(): 设置影响推演")
    print("- set_decision_guidance(): 设置决策指导")
    print("- generate_standard_analysis_report(): 生成标准分析报告")
    print("\n深度研究层方法：")
    print("- set_basic_info(): 设置基本信息")
    print("- set_spread_analysis(): 设置传播分析")
    print("- set_iceberg_analysis(): 设置冰山模型分析")
    print("- set_5why_analysis(): 设置5Why根因分析")
    print("- set_5m1e_analysis(): 设置5M1E多维度分析")
    print("- set_stakeholders(): 设置利益相关者分析")
    print("- set_theory_analysis(): 设置理论框架解读")
    print("- set_cognitive_bias(): 设置认知偏差检查")
    print("- set_risk_assessment(): 设置风险评估")
    print("- set_conclusion(): 设置结论与建议")
    print("- generate_deep_research_report(): 生成深度研究报告")
