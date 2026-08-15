---
name: humanities-paper-writing
description: Write publication-ready papers for Humanities and Social Sciences disciplines. Supports APA, MLA, and Chicago citation formats. Use when drafting journal articles, literature reviews, qualitative research papers, or thesis chapters. Includes citation verification workflows, journal submission guidance, and STRICT citation hallucination prevention.
version: 1.1.0
author: Orchestra Research
license: MIT
tags: [Academic Writing, Humanities, Social Sciences, APA, MLA, Chicago, Qualitative Research, Journal Article, Literature Review, Citation Integrity]
dependencies: [semanticscholar, openalex, requests]
---

# ⚠️ CRITICAL: Citation Hallucination Prevention

**This is the MOST IMPORTANT section. AI-generated citations have ~40% error rate. Hallucinated references are academic misconduct that can result in paper rejection, retraction, and career damage.**

## 🚫 Absolute Rules

| ❌ NEVER DO THIS | ✅ ALWAYS DO THIS |
|------------------|---------------------|
| Write a citation from memory | **Always** search database first |
| Say "I think Smith (2020) said..." | Verify the paper exists |
| Guess author names or titles | Get exact metadata from API |
| Invent a plausible-sounding reference | Mark as `[CITATION NEEDED]` if not found |
| Copy a similar-looking citation | Verify the claimed观点 exists in source |

## ⚡ Mandatory Citation Workflow

**Every single citation must follow this exact process:**

```
1. STOP WRITING when you want to add a citation
2. SEARCH → Use OpenAlex/Semantic Scholar API to find the paper
3. VERIFY → Confirm paper exists in 2+ sources  
4. FETCH → Get exact metadata (author, title, year, DOI, pages)
5. CHECK → Verify the claim you're citing appears in the paper
6. FORMAT → Apply correct APA/MLA/Chicago format
7. FLAG → If any step fails → mark [CITATION NEEDED] and inform user
```

## 🔒 Before Presenting Any Draft

You MUST show the user a verification summary:

```
CITATION VERIFICATION SUMMARY:
- ✅ Verified: Anderson (1983) - "Imagined Communities" - DOI confirmed
- ⚠️ NEEDS REVIEW: "Smith (2020) argues..." - cannot verify, marked as [CITATION NEEDED]
- ❌ REMOVED: "Jones claims..." - could not verify, removed from draft
```

---

# Academic Paper Writing for Humanities & Social Sciences

Expert-level guidance for writing publication-ready papers in **Humanities and Social Sciences** disciplines. This skill provides comprehensive support for journal articles, literature reviews, qualitative research papers, and thesis chapters, with proper citation management using APA, MLA, and Chicago formats.

## Core Philosophy: Argument-Driven Writing

**Academic writing in humanities and social sciences is fundamentally about constructing persuasive arguments through evidence and reasoning.**

Unlike experimental sciences where results speak for themselves, humanities papers must:
1. **Build a coherent argument** - Every paragraph should advance your thesis
2. **Engage with existing scholarship** - Position your work within ongoing conversations
3. **Provide textual/thematic evidence** - Support claims with careful analysis
4. **Acknowledge complexity** - Nuance and counter-arguments strengthen your position

**Key Principle**: A humanities paper is not just a collection of observations—it is a structured argument that contributes to scholarly discourse.

---

## When to Use This Skill

Use this skill when:
- **Writing a journal article** for humanities/social science journals
- **Conducting a literature review** or systematic review
- **Drafting qualitative research** (case studies, ethnographies, discourse analysis)
- **Preparing a thesis or dissertation chapter**
- **Converting conference papers** to journal articles
- **Formatting citations** in APA, MLA, or Chicago style

---

## Quick Start: Paper Type Identification

When beginning a writing task, first identify the paper type:

| Paper Type | Characteristics | Typical Length |
|------------|-----------------|----------------|
| **Journal Article** | Original research, peer-reviewed | 6,000-12,000 words |
| **Literature Review** | Synthesizes existing scholarship | 5,000-10,000 words |
| **Research Note** | Shorter, focused contribution | 3,000-5,000 words |
| **Case Study** | In-depth analysis of specific case | 5,000-8,000 words |
| **Thesis Chapter** | Part of larger dissertation | 8,000-15,000 words |

---

## Workflow 0: Starting from Research Materials

When beginning paper writing, start by understanding the project:

```
Project Understanding:
- [ ] Step 1: Review existing research materials and notes
- [ ] Step 2: Identify the central thesis or argument
- [ ] Step 3: Determine the target journal or publication
- [ ] Step 4: Gather and organize relevant literature
- [ ] Step 5: Outline the paper structure
- [ ] Step 6: Draft sections iteratively with feedback
```

**Step 1: Review Research Materials**

Look for:
- Research notes and annotated bibliographies
- Primary source materials (texts, archives, interview transcripts)
- Existing drafts or conference papers
- Feedback from advisors or colleagues

**Step 2: Articulate the Central Argument**

Before writing, explicitly state:
- What is your main thesis or claim?
- What scholarly conversation are you entering?
- What gap in the literature does your work address?

> "Based on my understanding of your materials, the central argument appears to be [X].
> This contributes to [scholarly conversation] by [Y]. Is this the framing you want?"

**Step 3: Identify Target Publication**

The target journal affects:
- Citation format (APA, MLA, Chicago)
- Word count limits
- Section structure expectations
- Audience and tone

---

## Paper Structure Frameworks

### Framework 1: Standard Journal Article Structure

```markdown
1. Introduction (10-15% of paper)
   - Hook: Engaging opening that establishes significance
   - Context: Background on the scholarly conversation
   - Thesis: Your central argument (clearly stated)
   - Roadmap: Brief preview of paper structure

2. Literature Review / Theoretical Framework (15-20%)
   - Survey of relevant scholarship
   - Identification of gap or problem
   - Your theoretical approach

3. Methodology / Approach (10-15%)
   - Research design and rationale
   - Data sources or primary materials
   - Analytical framework

4. Analysis / Body Sections (40-50%)
   - Organized by themes, cases, or chronological progression
   - Each section advances the argument
   - Evidence integrated with analysis

5. Discussion (10-15%)
   - Interpretation of findings
   - Connection to broader implications
   - Limitations and counter-arguments

6. Conclusion (5-10%)
   - Restate thesis in light of evidence
   - Significance and contributions
   - Directions for future research
```

### Framework 2: Literature Review Structure

```markdown
1. Introduction
   - Scope and purpose of review
   - Criteria for inclusion
   - Organizational structure

2. Thematic Sections
   - Group literature by themes or approaches
   - Synthesize rather than summarize
   - Identify patterns, debates, gaps

3. Critical Analysis
   - Evaluate strengths and weaknesses
   - Identify methodological issues
   - Point to underexplored areas

4. Conclusion
   - Summary of key findings
   - Implications for the field
   - Recommendations for future research
```

### Framework 3: Qualitative Research Structure

```markdown
1. Introduction
   - Research problem and significance
   - Research questions
   - Brief methodology overview

2. Literature Review
   - Theoretical background
   - Previous research on topic

3. Methodology
   - Research design
   - Data collection methods
   - Analytical approach
   - Ethical considerations

4. Findings
   - Organized by themes
   - Rich description with quotes/examples
   - Interpretation integrated

5. Discussion
   - Connection to literature
   - Theoretical implications
   - Practical implications
   - Limitations

6. Conclusion
```

---

## Citation Formats Quick Reference

### APA 7th Edition (Social Sciences)

**In-text citation:**
- Single author: (Smith, 2023) or Smith (2023) argues...
- Two authors: (Smith & Jones, 2023)
- Three or more: (Smith et al., 2023)
- Direct quote: (Smith, 2023, p. 45)

**Reference list format:**
```
Smith, J. A. (2023). Title of article in sentence case. Journal Name in Title Case, Volume(Issue), page-range. https://doi.org/xxxxx
```

**When to use:** Psychology, Education, Business, Sociology, Political Science

### MLA 9th Edition (Humanities)

**In-text citation:**
- Standard: (Smith 45) - author's last name and page number
- No author: ("Title" 45)
- Multiple works by same author: (Smith, Book Title 45)

**Works Cited format:**
```
Smith, John A. "Title of Article in Quotation Marks." Journal Name in Title Case, vol. 25, no. 3, 2023, pp. 45-67.
```

**When to use:** Literature, Languages, Cultural Studies, Philosophy, Arts

### Chicago 17th Edition (History, Some Social Sciences)

**Two systems:**

1. **Notes-Bibliography (Humanities):**
   - Footnote: John A. Smith, Article Title, Journal Name 25, no. 3 (2023): 45.
   - Shortened: Smith, "Article Title," 47.
   - Bibliography: Smith, John A. "Article Title." Journal Name 25, no. 3 (2023): 45-67.

2. **Author-Date (Social Sciences):**
   - In-text: (Smith 2023, 45)
   - Reference list: Smith, John A. 2023. "Article Title." Journal Name 25 (3): 45-67.

**When to use:** History, Art History, Philosophy, Religion, some interdisciplinary fields

---

## ⚠️ CRITICAL: Never Hallucinate Citations

**This is the most important rule in academic writing with AI assistance.**

### The Problem
AI-generated citations have a **~40% error rate**. Hallucinated references—papers that don't exist, wrong authors, incorrect years, fabricated DOIs—are a serious form of academic misconduct.

### The Rule
**NEVER generate citations from memory. ALWAYS fetch programmatically.**

| Action | ✅ Correct | ❌ Wrong |
|--------|-----------|----------|
| Adding a citation | Search database → verify → fetch | Write from memory |
| Uncertain about a paper | Mark as `[CITATION NEEDED]` | Guess the reference |
| Can't find exact paper | Note: "placeholder - verify" | Invent similar-sounding paper |

### Recommended Databases for Citation Search

| Database | Coverage | Access |
|----------|----------|--------|
| **OpenAlex** | All disciplines, 474M+ works | Free API |
| **Google Scholar** | All disciplines | Web search |
| **JSTOR** | Humanities, Social Sciences | Institutional access |
| **Project MUSE** | Humanities, Social Sciences | Institutional access |
| **Semantic Scholar** | All disciplines | Free API |

---

## Writing Style Guidelines

### Academic Voice

**Use formal, precise language:**
- Avoid contractions in formal writing (don't → do not)
- Use active voice when appropriate ("This study examines...")
- Maintain objective tone while acknowledging positionality
- Avoid absolute claims; use appropriate hedging ("suggests," "indicates," "may")

### Paragraph Structure

**Each paragraph should:**
1. Begin with a clear topic sentence
2. Develop one main idea
3. Include evidence or examples
4. Connect to your overall argument
5. Transition to the next paragraph

### Argument Development

**Strong arguments:**
- Present a clear, debatable thesis
- Anticipate and address counter-arguments
- Support claims with specific evidence
- Explain how evidence supports claims
- Show significance of findings

### Common Writing Issues

| Issue | Solution |
|-------|----------|
| Vague thesis | Make specific, debatable claim |
| Chronological organization | Reorganize by theme or argument |
| Summary without analysis | Add interpretation after each summary |
| Missing transitions | Add explicit connections between ideas |
| Over-quoting | Paraphrase more; quote only essential passages |

---

## Journal Submission Workflow

### Workflow 2: Preparing for Journal Submission

```
Submission Preparation:
- [ ] Step 1: Verify target journal requirements
- [ ] Step 2: Format citations correctly (APA/MLA/Chicago)
- [ ] Step 3: Check word count and formatting
- [ ] Step 4: Write abstract and keywords
- [ ] Step 5: Prepare cover letter
- [ ] Step 6: Final proofreading
- [ ] Step 7: Submit via journal portal
```

**Step 1: Journal Requirements**

Check for:
- Word limit (typically 6,000-12,000 words for articles)
- Citation format required
- Abstract length (usually 150-250 words)
- Number of keywords (typically 5-8)
- Section formatting requirements
- File format (usually Word or PDF)

**Step 2: Citation Verification**

Before submission:
- Verify all citations exist and are accurate
- Ensure in-text citations match reference list
- Check formatting consistency
- Remove any placeholder citations

**Step 3: Abstract Writing**

A good abstract includes:
1. Research problem or question
2. Methodology or approach
3. Key findings or arguments
4. Significance or implications

**Step 4: Cover Letter**

Include:
- Paper title and word count
- Brief statement of contribution
- Confirmation of originality
- Suggested reviewers (if requested)
- Any conflicts of interest

---

## Revision and Response to Reviewers

### When Receiving Reviews

1. **Read all comments carefully** before responding
2. **Categorize feedback:**
   - Must address (fatal flaws, missing elements)
   - Should address (improvements, clarifications)
   - Optional (style preferences, minor suggestions)
3. **Create a response document** addressing each point
4. **Revise systematically** with changes tracked

### Response Letter Format

```
Dear Editor,

Thank you for the opportunity to revise our manuscript. We appreciate the thoughtful feedback from the reviewers and have carefully addressed each comment.

Response to Reviewer 1:

Comment 1: [Quote reviewer comment]
Response: [Explain how you addressed this]
Revision: [Note specific changes, e.g., "See page 5, paragraph 2"]

Comment 2: [Quote reviewer comment]
Response: [Explain your response]

[Continue for all comments]

We believe these revisions have strengthened the manuscript and hope it is now suitable for publication.

Sincerely,
[Author names]
```

---

## Common Paper Types and Their Requirements

### Literature Review

**Purpose:** Synthesize and critically evaluate existing scholarship

**Key elements:**
- Clear scope and inclusion criteria
- Thematic organization
- Critical analysis, not just summary
- Identification of gaps

### Case Study

**Purpose:** In-depth analysis of a specific case or phenomenon

**Key elements:**
- Clear case selection rationale
- Rich description and context
- Connection to theoretical framework
- Analytical insights beyond description

### Theoretical Paper

**Purpose:** Develop or critique theoretical frameworks

**Key elements:**
- Clear exposition of existing theory
- Original contribution or critique
- Illustrative examples
- Implications for research/practice

### Empirical Research

**Purpose:** Present original research findings

**Key elements:**
- Clear research questions
- Appropriate methodology
- Systematic analysis
- Connection to literature

---

## References & Resources

### Reference Documents

| Document | Contents |
|----------|----------|
| [citation-formats.md](references/citation-formats.md) | Detailed APA, MLA, Chicago guidelines |
| [writing-guide.md](references/writing-guide.md) | Style, structure, and argumentation |
| [citation-workflow.md](references/citation-workflow.md) | Citation search and verification |
| [submission-guide.md](references/submission-guide.md) | Journal selection and submission |

### External Resources

**Citation Formats:**
- [Purdue OWL APA Guide](https://owl.purdue.edu/owl/research_and_citation/apa_style/)
- [Purdue OWL MLA Guide](https://owl.purdue.edu/owl/research_and_citation/mla_style/)
- [Chicago Manual of Style Online](https://www.chicagomanualofstyle.org/)

**Writing Guides:**
- [Gopen & Swan: The Science of Scientific Writing](https://cseweb.ucsd.edu/~swanson/papers/science-of-writing.pdf)
- Williams & Colomb: The Craft of Research
- Booth et al.: The Craft of Research

**Databases:**
- [OpenAlex](https://openalex.org/) - Free, comprehensive academic search
- [Google Scholar](https://scholar.google.com/) - Broad academic search
- [JSTOR](https://www.jstor.org/) - Humanities and social sciences
- [Semantic Scholar](https://www.semanticscholar.org/) - AI-powered research tool
