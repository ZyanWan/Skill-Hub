# Citation Verification Workflow

**⚠️ CRITICAL: AI-generated citations have ~40% error rate. Never write citations from memory.**

This guide provides workflows and code for verifying citations programmatically, ensuring academic integrity in your writing.

---

## Recommended Databases

### ✅ Fully Open (No API Key Required)

| Database | Coverage | Works | API Status | Best For |
|----------|----------|-------|------------|----------|
| **OpenAlex** | Global | 474M+ | ✅ Free, no key | All disciplines - RECOMMENDED |
| **arXiv** | Preprints | 2.4M+ | ✅ Free, no key | CS, Physics, Math |
| **DOAJ** | Open Access Journals | 21K+ journals, ~10M articles | ✅ Free, no key | Quality-controlled OA |
| **PubMed** | Biomedical | 37M+ | ✅ Free, no key | Medicine, Biology |
| **CrossRef** | DOI Registry | 100M+ | ✅ Free, no key | DOI lookup |

### ✅ Free Registration Required

| Database | Coverage | API Status | Best For |
|----------|----------|------------|----------|
| **Semantic Scholar** | Global | ✅ Free API | AI-enhanced search |
| **CORE** | Global | ✅ Free API | Aggregated research |
| **Unpaywall** | Open Access | ✅ Free API | Finding OA versions |

### ⚠️ Institutional Access Required

| Database | Notes |
|----------|-------|
| Web of Science | Requires institutional subscription |
| Scopus | Requires institutional subscription |
| JSTOR | Requires institutional subscription |
| IEEE Xplore | Requires institutional subscription |

### 🎯 Recommended Priority Order

1. **OpenAlex** - Best overall: most comprehensive, free, stable
2. **Semantic Scholar** - AI-enhanced, good for citation analysis
3. **arXiv** - Best for CS/Physics preprints
4. **PubMed** - Essential for biomedical research
5. **DOAJ** - Quality-controlled open access journals

---

## ⚠️ Important: Chinese Academic Databases (CNKI/万方)

### The Challenge

**Chinese academic databases (CNKI/万方/维普) do NOT have open APIs.** This is a significant limitation for papers that cite Chinese-language scholarship.

| Database | API Available | Can AI Access? |
|----------|---------------|----------------|
| CNKI (知网) | ❌ No | No - requires paid institutional access |
| 万方 | ❌ No | No - requires paid institutional access |
| 维普 | ❌ No | No - requires paid institutional access |
| 百度学术 | ⚠️ Unofficial | Limited - unstable, may be blocked |

### Recommended Workflow for Chinese Sources

For papers that need to cite Chinese academic sources:

#### Option 1: Use Alternative Verified Sources

1. Search for English-language translations or discussions of the Chinese source
2. Check if the Chinese work is indexed in:
   - **OpenAlex** (some Chinese journals are indexed)
   - **CrossRef** (if DOI exists)
   - **Google Scholar** (can find some CNKI records)

#### Option 2: User-Provided Citations (Recommended)

When you need to cite Chinese sources:

```
CITATION WORKFLOW FOR CHINESE SOURCES:

1. Tell the user: "Please provide the full citation details for the CNKI/万方 source"

2. The user should provide:
   - Full Chinese title (中文标题)
   - Author name(s) in Chinese and Pinyin
   - Year of publication
   - Journal/Book name in Chinese
   - Volume, Issue, Page numbers
   - DOI (if available)
   - CNKI link (如果可以获取)

3. You will then:
   - Format the citation correctly in APA/MLA/Chicago
   - Create a verification placeholder
   - Instruct user to verify the citation manually

Example:
User provides: "李明 (2020). 数字人文研究方法论. 图书馆学研究, 41(3), 45-50."

You format and mark:
[需要人工核实 - 用户提供] Li, M. (2020). 数字人文研究方法论. 图书馆学研究, 41(3), 45-50. CNKI源，请核实
```

#### Option 3: Baidu Scholar (Limited)

You can try searching Baidu Scholar for Chinese papers:

```python
# Note: This is unreliable and may be blocked
# Use only as last resort

def search_baidu_scholar(query: str):
    """
    Search Baidu Scholar (百度学术)
    WARNING: Unstable, may be blocked, no API
    """
    # This requires special handling and may not work
    # Recommend using user-provided citations instead
    pass
```

---

## 🚨 ENFORCED SELF-CHECK: Every Output Must Pass This

**Before presenting ANY text with citations, you MUST run this check:**

```
SELF-CHECK COMPLETED:
□ I searched OpenAlex/Semantic Scholar for EVERY citation I added
□ I verified each paper exists in at least 1 database
□ I have exact author names, titles, and years from the API
□ I confirmed the claimed argument actually appears in the source
□ Any uncertain citations are marked [CITATION NEEDED]
□ I can explain to the user HOW I verified each citation
```

**If you cannot complete this self-check → Do not present the draft → Search first**

---

## The Golden Rule

```
IF you cannot programmatically fetch a citation:
    → Mark it as [CITATION NEEDED] or [PLACEHOLDER - VERIFY]
    → Tell the author explicitly
    → NEVER invent a plausible-sounding reference
```

---

## Workflow: Adding Citations

```
Citation Verification (MANDATORY for every citation):
- [ ] Step 1: Search using OpenAlex, Semantic Scholar, or Google Scholar
- [ ] Step 2: Verify paper exists in 2+ sources
- [ ] Step 3: Retrieve citation data via DOI or API
- [ ] Step 4: Verify the claim you're citing actually appears in the paper
- [ ] Step 5: Format citation according to required style (APA/MLA/Chicago)
- [ ] Step 6: If ANY step fails → mark as placeholder, inform author
```

---

## Recommended Databases

| Database | Coverage | API | Best For |
|----------|----------|-----|----------|
| **OpenAlex** | 474M+ works, all disciplines | Free, no key needed | Comprehensive search |
| **Semantic Scholar** | All disciplines, AI-enhanced | Free API | Paper search, citations |
| **CrossRef** | DOI registry | Free API | DOI lookup, BibTeX |
| **Google Scholar** | All disciplines | No official API | Verification |
| **JSTOR** | Humanities, Social Sciences | Institutional access | Humanities research |
| **PubMed** | Biomedical, health | Free API | Health-related topics |

---

## Code Examples

### 1. OpenAlex API Search

```python
import requests

def search_openalex(query: str, limit: int = 10):
    """
    Search OpenAlex for academic papers.
    Free, no API key required.
    """
    url = "https://api.openalex.org/works"
    params = {
        "search": query,
        "per_page": limit,
        "mailto": "your-email@example.com"  # Optional, for faster requests
    }
    
    response = requests.get(url, params=params)
    response.raise_for_status()
    return response.json()

def get_work_by_doi(doi: str):
    """Get paper details by DOI."""
    url = f"https://api.openalex.org/works/doi:{doi}"
    response = requests.get(url)
    if response.status_code == 200:
        return response.json()
    return None

# Example usage
results = search_openalex("Benedict Anderson imagined communities")
for work in results.get("results", []):
    print(f"Title: {work['title']}")
    print(f"DOI: {work.get('doi', 'N/A')}")
    print(f"Year: {work.get('publication_year', 'N/A')}")
    print(f"OpenAlex ID: {work['id']}")
    print("---")
```

### 2. Semantic Scholar API Search

```python
import requests

def search_semantic_scholar(query: str, limit: int = 10):
    """
    Search Semantic Scholar for papers.
    Free API, optional API key for higher limits.
    """
    url = "https://api.semanticscholar.org/graph/v1/paper/search"
    params = {
        "query": query,
        "limit": limit,
        "fields": "title,authors,year,doi,url,venue,citationCount"
    }
    
    response = requests.get(url, params=params)
    response.raise_for_status()
    return response.json()

# Example usage
results = search_semantic_scholar("digital humanities archives")
for paper in results.get("data", []):
    print(f"Title: {paper['title']}")
    print(f"Authors: {[a['name'] for a in paper.get('authors', [])]}")
    print(f"Year: {paper.get('year', 'N/A')}")
    print(f"DOI: {paper.get('doi', 'N/A')}")
    print(f"Citations: {paper.get('citationCount', 0)}")
    print("---")
```

### 3. CrossRef API for DOI Lookup

```python
import requests

def doi_to_bibtex(doi: str) -> str:
    """
    Get BibTeX citation from DOI via CrossRef.
    """
    url = f"https://api.crossref.org/works/{doi}/transform"
    headers = {"Accept": "application/x-bibtex"}
    
    response = requests.get(url, headers=headers)
    if response.status_code == 200:
        return response.text
    return None

def get_work_metadata(doi: str):
    """Get JSON metadata for a DOI."""
    url = f"https://api.crossref.org/works/{doi}"
    response = requests.get(url)
    if response.status_code == 200:
        return response.json()["message"]
    return None

# Example usage
bibtex = doi_to_bibtex("10.1086/448926")
if bibtex:
    print(bibtex)
else:
    print("DOI not found")
```

### 4. Format Citation in APA/MLA/Chicago

```python
def format_citation_apa(work: dict) -> str:
    """Format citation in APA 7th style."""
    authors = work.get("author", [])
    year = work.get("publication_year", "n.d.")
    title = work.get("title", "")
    venue = work.get("venue", "")
    doi = work.get("doi", "")
    
    # Format authors
    if len(authors) == 0:
        author_str = "Unknown"
    elif len(authors) == 1:
        a = authors[0]
        author_str = f"{a.get('family', '')}, {a.get('given', '')[0]}."
    elif len(authors) <= 20:
        author_str = ", ".join(
            f"{a.get('family', '')}, {a.get('given', '')[0]}."
            for a in authors[:-1]
        )
        author_str += f", & {authors[-1].get('family', '')}, {authors[-1].get('given', '')[0]}."
    else:
        author_str = ", ".join(
            f"{a.get('family', '')}, {a.get('given', '')[0]}."
            for a in authors[:19]
        )
        author_str += ", ... " + f"& {authors[-1].get('family', '')}, {authors[-1].get('given', '')[0]}."
    
    # Format title (sentence case for APA)
    title_formatted = title[0].upper() + title[1:].lower() if title else ""
    
    citation = f"{author_str} ({year}). {title_formatted}."
    if venue:
        citation += f" {venue}."
    if doi:
        citation += f" https://doi.org/{doi.replace('https://doi.org/', '')}"
    
    return citation

def format_citation_mla(work: dict) -> str:
    """Format citation in MLA 9th style."""
    authors = work.get("author", [])
    year = work.get("publication_year", "n.d.")
    title = work.get("title", "")
    venue = work.get("venue", "")
    doi = work.get("doi", "")
    
    # Format authors
    if len(authors) == 0:
        author_str = "Unknown"
    elif len(authors) == 1:
        a = authors[0]
        author_str = f"{a.get('family', '')}, {a.get('given', '')}."
    elif len(authors) == 2:
        author_str = f"{authors[0].get('family', '')}, {authors[0].get('given', '')}, and {authors[1].get('given', '')} {authors[1].get('family', '')}."
    else:
        author_str = f"{authors[0].get('family', '')}, {authors[0].get('given', '')}, et al."
    
    citation = f'{author_str} "{title}."'
    if venue:
        citation += f" {venue},"
    citation += f" {year}."
    if doi:
        citation += f" {doi}"
    
    return citation
```

---

## Handling Verification Failures

### When You Cannot Verify a Citation

**Option 1: Explicit placeholder**
```
[CITATION NEEDED: Smith 2023 on digital archives - could not verify]
```

**Option 2: Note in text**
```
... as argued in prior work [PLACEHOLDER - verify Smith et al. 2023].
```

**Option 3: Alternative verified source**
```
... as scholars have noted (see [verified alternative source] for similar argument).
```

### Always Inform the Author

```
I could not verify the following citations and have marked them as placeholders:

1. Smith, J. (2023). "Digital Archives and Historical Method." 
   - Could not find in OpenAlex, Semantic Scholar, or Google Scholar
   - Similar paper found: Jones (2022) "Digital Methods in History"

2. Brown, K. (2021). Book title.
   - Found author but not this specific title
   - Possible alternative: Brown (2020) "Similar Title"

Please verify these before submission.
```

---

## Citation Management Tools

### Recommended Tools

| Tool | Features | Cost |
|------|----------|------|
| **Zotero** | Browser integration, free sync, BibTeX export | Free |
| **Mendeley** | PDF management, collaboration | Free |
| **EndNote** | Advanced features, institutional licenses | Paid |

### Zotero Integration

```python
# Zotero API for programmatic access
# Requires API key from zotero.org/settings/keys

import requests

def get_zotero_items(user_id: str, api_key: str, limit: int = 100):
    """Fetch items from Zotero library."""
    url = f"https://api.zotero.org/users/{user_id}/items"
    headers = {"Zotero-API-Key": api_key}
    params = {"limit": limit}
    
    response = requests.get(url, headers=headers, params=params)
    return response.json()
```

---

## Citation Rules Summary

| Situation | Action |
|-----------|--------|
| Found paper, got DOI, fetched data | ✅ Use the citation |
| Found paper, no DOI | ✅ Use URL or database reference |
| Paper exists but can't fetch data | ⚠️ Mark placeholder, inform author |
| Uncertain if paper exists | ❌ Mark `[CITATION NEEDED]`, inform author |
| "I think there's a paper about X" | ❌ **NEVER cite** - search first or mark placeholder |

---

## Pre-Submission Citation Checklist

- [ ] All citations verified via database search
- [ ] In-text citations match reference list
- [ ] Citation format consistent (APA/MLA/Chicago)
- [ ] No placeholder citations remain
- [ ] DOIs included where available
- [ ] Page numbers verified for direct quotes

---

## 🎯 Enhanced Workflow for Humanities/Social Sciences

Humanities papers often cite books, book chapters, and archival sources that may not be in standard academic databases. Use this enhanced workflow:

### For Journal Articles (Standard)

1. Search OpenAlex → Get DOI → Fetch metadata → Format citation
2. Verify in Semantic Scholar as backup

### For Books

1. Search OpenAlex (covers many books)
2. Search Google Books (books.google.com)
3. Verify publisher information
4. Format with publisher and ISBN if available

### For Book Chapters

1. Find the book in OpenAlex
2. Get chapter-specific information (author, pages)
3. Verify both book and chapter exist

### For Archival Sources

1. Acknowledge limitations in citation
2. Use standard archival citation format
3. Mark for user verification

---

## ⚠️ Red Flags: When to REJECT a Citation

If you encounter these, DO NOT use the citation:

- [ ] You didn't do a search query
- [ ] Found similar but not exact match
- [ ] Author names don't match known scholars in field
- [ ] Year seems wrong (future date, too early)
- [ ] Title doesn't match the claim
- [ ] Source is a preprint without verification
- [ ] You're "pretty sure" but can't confirm

**When in doubt → Leave it out → Mark as [CITATION NEEDED]**
