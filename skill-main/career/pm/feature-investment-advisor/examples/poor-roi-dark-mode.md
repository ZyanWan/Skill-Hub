# Example: Poor ROI Feature (Dark Mode)

**User:** "Users are requesting dark mode. Should we prioritize it?"

---

## Context Gathering

**User provides:**
- Current: $500K MRR, 2,000 customers, $250 ARPA, 3% monthly churn, 75% gross margin
- Feature: Full dark mode across product
- Dev cost: $80K (2 designers + 2 engineers × 1 month)
- Revenue connection: Indirect—may improve retention slightly

**Agent asks:** "What evidence do you have that dark mode will reduce churn?"

**User:** "Feature requests from 50 users. No data on churn impact."

---

## Calculations

- 50 feature requests out of 2,000 customers = 2.5% of base
- No validated churn impact
- Dev cost: $80K
- Optimistic scenario: Prevents 5 churns/year (2.5% of base)
- MRR saved: 5 × $250 = $1,250/month = $15K/year
- LTV impact (24-month lifetime): $15K × 24 = $360K

**ROI: $360K / $80K = 4.5:1** (looks okay, but based on weak assumptions)

---

## Recommendation

"**Build later** — Weak evidence for ROI

**Current case:**
- Revenue impact: $15K/year (optimistic)
- Development cost: $80K
- ROI: 4.5:1 (assumes dark mode prevents churn)

**Problem:**
- Only 50 users requested this (2.5% of base)
- No evidence dark mode reduces churn
- Churn interviews don't mention this as a top reason

**Alternative approach:**
1. **Survey churned customers** — Is dark mode in top 5 churn reasons?
2. **Test demand** — Ask trial users: "Would dark mode affect your decision to convert?"
3. **Reduce scope** — Build basic dark mode (20% cost) as experiment

**Better features to consider:**
- If retention is priority: Interview churned customers, find top 3 churn drivers
- If revenue is priority: Focus on expansion features (upsell, add-ons)

**Decision criteria to build:**
- If churn interviews show dark mode is top 3 reason — build
- If conversion research shows 10%+ impact — build
- Otherwise — deprioritize"
