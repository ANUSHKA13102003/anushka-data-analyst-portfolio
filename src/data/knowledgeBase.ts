export interface KnowledgeEntry {
  id: string;
  intent: string;
  keywords: string[];
  synonyms: string[];
  answer: string;
  bullets?: string[];
  links?: {
    label: string;
    href: string;
    external?: boolean;
  }[];
  followUps?: string[];
  projectSlug?: string;
}

export const DEFAULT_SUGGESTED_QUESTIONS = [
  "Walk me through Finance360.",
  "What SQL problem did you solve?",
  "Explain the DAX reporting discrepancy.",
  "How did you identify at-risk customers?",
  "Explain the e-commerce join problem.",
  "How does your AI Citizen Assistant work?",
  "What is your strongest technical project?",
  "What role are you looking for?",
];

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "finance360",
    intent: "finance360 overview",
    projectSlug: "finance360",
    keywords: [
      "finance360",
      "hul",
      "financial",
      "working capital",
      "cash flow",
      "ocf",
      "ebitda",
      "balance sheet",
      "ccc",
      "walk me through finance360",
    ],
    synonyms: ["flagship", "unilever", "fy25", "revenue growth", "liquidity", "current ratio"],
    answer:
      "Finance360 is my flagship end-to-end financial analytics project analysing 5 audited consolidated fiscal years (FY21–FY25, Ind AS, ₹ crore) of Hindustan Unilever Limited across PostgreSQL, Python, Excel (104 live formulas), and a 5-page Power BI report with 66 DAX measures.",
    bullets: [
      "Key divergence: FY25 Revenue grew +1.98% (₹63,121 Cr) and PAT grew +3.78%, but Operating Cash Flow fell −23.16% (₹15,469 Cr → ₹11,886 Cr).",
      "Liquidity tightened: Current Ratio dropped from 1.66x (FY24) to 1.33x (FY25), while DSO lengthened from 13.9 days (FY22) to 19.7 days (FY25).",
      "3-way verification: every KPI reconciles identically across SQL, Python, and DAX, backed by 9/9 automated pytest checks.",
    ],
    links: [
      { label: "Read Finance360 Case Study", href: "/projects/finance360" },
      {
        label: "View GitHub Repo",
        href: "https://github.com/ANUSHKA13102003/hul-financial-performance-working-capital-analytics",
        external: true,
      },
    ],
    followUps: [
      "Explain the DAX reporting discrepancy.",
      "What SQL problem did you solve?",
      "What role are you looking for?",
    ],
  },
  {
    id: "dax-discrepancy",
    intent: "dax reporting discrepancy",
    projectSlug: "finance360",
    keywords: [
      "dax",
      "360.56",
      "360",
      "1.98",
      "discrepancy",
      "filter context",
      "bug",
      "error",
      "wrong",
      "incorrect",
      "growth card",
    ],
    synonyms: ["power bi bug", "mistake", "fixed", "reconciliation", "max period"],
    answer:
      "The 360.56% figure was NOT real revenue growth — it was a Power BI DAX filter-context bug I caught and fixed during validation on Finance360.",
    bullets: [
      "Root cause: with no fiscal-year slicer selected, [Total Revenue] summed all 5 years (₹285,071 Cr), while [Previous Year Revenue] resolved MAX(period_end_date) (FY25) and stepped back to FY24 only (₹61,896 Cr): (285,071 − 61,896) / 61,896 = 360.56%.",
      "Fix: anchored YoY numerators, Executive Snapshot KPI cards, balance-sheet stock metrics, and variance cards to MAX(reporting_periods[period_end_date]).",
      "Result: the unfiltered card now shows the verified 1.98% FY25 growth and matches PostgreSQL SQL and Python exactly.",
    ],
    links: [{ label: "See Root Cause in Finance360", href: "/projects/finance360#deep-dive" }],
    followUps: ["Walk me through Finance360.", "Explain the e-commerce join problem."],
  },
  {
    id: "sql-problem",
    intent: "sql problem solved",
    keywords: [
      "sql",
      "query",
      "join",
      "cte",
      "window",
      "lag",
      "ntile",
      "duckdb",
      "postgres",
      "sqlite",
      "mysql",
      "database",
    ],
    synonyms: ["grain", "aggregation", "fan-out", "sql problem", "technical"],
    answer:
      "Across my projects I treat SQL as a data-integrity tool first — not just a way to pull totals. Three concrete SQL problems I solved:",
    bullets: [
      "E-Commerce (DuckDB / MySQL): prevented many-to-many join fan-out across 99,441 Olist orders by pre-aggregating items, payments, and deduplicated reviews to 1 row per order_id before joining.",
      "Retail Win-Back (SQLite): used a self-join matching sale invoices to cancellation credit notes on stock_code, customer_id, and negated quantity to isolate two bulk orders reversed within 12–16 minutes (dropping cancellation rate from 3.65% to 2.43%).",
      "Finance360 (PostgreSQL): used CTEs, LAG() window functions, and NULLIF() zero-denominator checks to flag years where revenue rose while operating cash flow fell.",
    ],
    links: [
      { label: "E-Commerce Case Study", href: "/projects/ecommerce-revenue-retention" },
      { label: "Retail Win-Back Case Study", href: "/projects/retail-customer-winback" },
      {
        label: "SQL 50 Practice Repo",
        href: "https://github.com/ANUSHKA13102003/sql-50-leetcode",
        external: true,
      },
    ],
    followUps: [
      "Explain the e-commerce join problem.",
      "How did you identify at-risk customers?",
    ],
  },
  {
    id: "ecommerce-join",
    intent: "ecommerce join problem",
    projectSlug: "ecommerce-revenue-retention",
    keywords: [
      "ecommerce",
      "e-commerce",
      "olist",
      "99441",
      "99,441",
      "join problem",
      "fan-out",
      "fan out",
      "delivery",
      "late",
      "review",
      "2.57",
      "4.29",
      "brazil",
      "states",
      "repeat",
    ],
    synonyms: ["many-to-many", "order grain", "al", "ma", "pi", "retention"],
    answer:
      "In the Olist e-commerce dataset (99,441 orders), a single order can have multiple items, multiple installment payments, and more than one review. Joining raw tables directly causes many-to-many row multiplication and inflates revenue.",
    bullets: [
      "Solution: aggregated order_items, order_payments, and deduplicated order_reviews (most recent review via ROW_NUMBER) to 1 row per order_id before joining.",
      "Same-day split carts: defined 'True Repeat' as 2+ delivered orders on 2+ distinct calendar days, separating 786 split-cart buyers from real returning customers (2.16% true repeat rate).",
      "Delivery finding: late orders average 2.57 stars (n = 7,826) vs. 4.29 on-time (n = 87,998, p < 0.0001). Three states flagged for carrier escalation: AL (23.9% late), MA (19.7%), and PI (16.0%).",
    ],
    links: [
      { label: "Read E-Commerce Case Study", href: "/projects/ecommerce-revenue-retention" },
      {
        label: "View GitHub Repo",
        href: "https://github.com/ANUSHKA13102003/ecommerce-revenue-retention-intelligence",
        external: true,
      },
    ],
    followUps: ["How did you identify at-risk customers?", "Walk me through Finance360."],
  },
  {
    id: "retail-rfm",
    intent: "at-risk customers and cancellations",
    projectSlug: "retail-customer-winback",
    keywords: [
      "retail",
      "win-back",
      "winback",
      "at-risk",
      "at risk",
      "831",
      "rfm",
      "1.44",
      "cancel",
      "cancellation",
      "3.65",
      "2.43",
      "80",
      "online retail",
    ],
    synonyms: ["bulk order", "reversed", "champions", "5852", "5,852", "segmentation", "plotly"],
    answer:
      "Using UCI Online Retail II (1,067,371 raw rows cleaned to 1,033,036 classified SQLite rows), I segmented 5,852 identified customers using SQL NTILE(5) RFM scoring and ordered CASE rules.",
    bullets: [
      "At-Risk segment: 831 customers associated with £1.44M (£1,437,519.98) in historical spend — strictly historical context, NOT recovered revenue. Just the top quartile (208 buyers) holds £930,836.71.",
      "Cancellation audit: headline cancellation rate was 3.65% (£716,426), but isolating two bulk orders reversed within 12–16 minutes (£245,653 combined) showed an underlying rate of 2.43% (£470,773).",
      "Action list: shortlisted 80 recurring products meeting gross ≥ £5,000, cancellations ≥ £1,000, and rate > 2.43% for quality/fulfillment review.",
    ],
    links: [
      { label: "Read Retail Win-Back Case Study", href: "/projects/retail-customer-winback" },
      {
        label: "Open Live Plotly Dashboard",
        href: "https://anushka13102003.github.io/retail-customer-winback-analytics/",
        external: true,
      },
    ],
    followUps: ["Explain the e-commerce join problem.", "What role are you looking for?"],
  },
  {
    id: "ai-citizen",
    intent: "ai citizen assistant architecture",
    projectSlug: "ai-citizen-assistant",
    keywords: [
      "ai",
      "citizen",
      "assistant",
      "rag",
      "chromadb",
      "scheme",
      "hindi",
      "document",
      "pdf",
      "ocr",
      "bm25",
      "embedding",
      "gemini",
      "pii",
    ],
    synonyms: ["sahayak", "government", "retrieval", "chunking", "privacy", "hallucination"],
    answer:
      "AI Citizen Assistant is a team capstone: a live bilingual (English / हिन्दी / Hinglish) Flask web app helping Indian citizens check welfare-scheme eligibility and inspect uploaded PDFs or phone photos with page citations.",
    bullets: [
      "RAG pipeline: uploaded pages are PII-redacted, split into 1,200-character chunks (150 overlap) carrying filename/page metadata, then retrieved with hybrid BM25 + vector search fused by RRF before Gemini Flash answers. Hosted demo uses Gemini embeddings with BM25 fallback; the local setup uses all-MiniLM-L6-v2 in an in-memory ChromaDB collection.",
      "Deterministic layer: 35 HTTP-verified Central & Uttar Pradesh schemes in a rules engine, plus OCR extraction (PyMuPDF, pdfplumber, pytesseract) and automatic verified-data fallback when Gemini is unavailable.",
      "Team disclosure: built as a team capstone; the repository documents the shared application rather than a per-member split.",
      "Verified quality: 27/27 pytest tests passed, 23/23 official .gov.in links HTTP 200, and 40/40 grounded eval checks in both live and fallback modes.",
    ],
    links: [
      { label: "Read AI Citizen Assistant Case Study", href: "/projects/ai-citizen-assistant" },
      {
        label: "Open Live App (Render)",
        href: "https://ai-citizen-assistant-7wzg.onrender.com",
        external: true,
      },
    ],
    followUps: ["What is your strongest technical project?", "What role are you looking for?"],
  },
  {
    id: "hospital",
    intent: "hospital readmission risk",
    projectSlug: "hospital-readmission-risk",
    keywords: [
      "hospital",
      "readmission",
      "diabetes",
      "healthcare",
      "auc",
      "roc",
      "fastapi",
      "scikit",
      "sklearn",
      "nurse",
      "clinical",
    ],
    synonyms: ["medical", "patient", "model", "machine learning", "101766", "99343"],
    answer:
      "Hospital Readmission Risk Analytics ranks 99,343 eligible diabetic inpatient stays (from 101,766 raw UCI encounters) to help care teams prioritize limited follow-up calling capacity.",
    bullets: [
      "Leakage prevention: used 3-way GroupShuffleSplit by patient_nbr so train, validation, and test sets have zero patient overlap.",
      "Performance: HistGradientBoosting reached 0.6644 ROC-AUC (vs. 0.6583 Logistic Regression), capturing 37.9% of 30-day readmissions inside the Top 20% calling queue (1.89x lift).",
      "Limitation: educational prototype only — NOT clinically validated and NOT approved for clinical use.",
    ],
    links: [
      { label: "Read Hospital Risk Case Study", href: "/projects/hospital-readmission-risk" },
      {
        label: "View GitHub Repo",
        href: "https://github.com/ANUSHKA13102003/hospital-readmission-risk-analytics",
        external: true,
      },
    ],
    followUps: ["Walk me through Finance360.", "What is your strongest technical project?"],
  },
  {
    id: "strongest-project",
    intent: "strongest technical project",
    keywords: [
      "strongest",
      "best project",
      "favorite project",
      "favourite project",
      "proud of",
      "flagship",
      "top project",
    ],
    synonyms: ["most impressive", "recommend", "start with"],
    answer:
      "Finance360 is my strongest flagship project for Data Analyst and BI interviews because it shows the full spectrum of analytical judgment — not just visuals.",
    bullets: [
      "It combines PostgreSQL schema + SQL analytics, Python KPI engine + 9 automated pytest tests, 5-sheet live-formula Excel, and a 5-page Power BI report (66 DAX measures).",
      "It proves I verify numbers before trusting them: catching the 360.56% → 1.98% DAX filter-context error and flagging HUL's −23.16% FY25 operating cash flow decline.",
      "For a pure SQL & customer analytics angle, Retail Win-Back (3.65% → 2.43% cancellation audit) and E-Commerce (join fan-out + Welch's t-test) are close runners-up.",
    ],
    links: [
      { label: "Open Finance360 Case Study", href: "/projects/finance360" },
      { label: "Compare All Projects", href: "/#work" },
    ],
    followUps: [
      "Explain the DAX reporting discrepancy.",
      "What SQL problem did you solve?",
    ],
  },
  {
    id: "role-and-contact",
    intent: "target roles and availability",
    keywords: [
      "role",
      "job",
      "hire",
      "hiring",
      "opportunity",
      "looking for",
      "available",
      "availability",
      "location",
      "contact",
      "email",
      "phone",
      "resume",
      "cv",
      "education",
      "cgpa",
      "internship",
      "ybi",
    ],
    synonyms: ["greater noida", "fresher", "entry level", "entry-level", "graduation", "iilm"],
    answer:
      "I'm a fresher / entry-level candidate based in Greater Noida, India (B.Tech CSE — Data Science, IILM University, Aug 2023 – Aug 2027 expected, CGPA 8.00/10), actively open to Entry-Level Data Analyst, Junior Data Analyst, BI Analyst, Reporting Analyst, and Junior Business Analyst roles.",
    bullets: [
      "Internship: Data Science Intern at YBI Foundation (May–July 2023) focusing on EDA in Python, data quality, and repeatable analytical reporting.",
      "Certifications: IBM Data Science Professional Certificate & Deloitte Data Analytics Virtual Experience.",
      "Achievement: Akshar Bhushan Award — Top 42 of 5,000+ participants in a district-level letter-writing competition.",
      "Direct contact: its.anushka869@gmail.com · +91-7497896940.",
    ],
    links: [
      {
        label: "Download Resume PDF",
        href: "/resume/Anushka_Data_Analyst_Resume.pdf",
        external: true,
      },
      { label: "Email Anushka", href: "mailto:its.anushka869@gmail.com", external: true },
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/anushka-data-analyst/",
        external: true,
      },
    ],
    followUps: ["Walk me through Finance360.", "What is your strongest technical project?"],
  },
  {
    id: "who-is-anushka",
    intent: "introduction and background summary",
    keywords: [
      "who is anushka",
      "about anushka",
      "tell me about yourself",
      "tell me about anushka",
      "introduce yourself",
      "introduction",
      "your background",
      "background",
      "who are you",
      "summary",
      "bio",
      "profile summary",
      "overview",
    ],
    synonyms: ["yourself", "about you", "pitch", "elevator pitch", "in short"],
    answer:
      "Anushka is an entry-level Data Analyst based in Greater Noida, India, and a final-year B.Tech Computer Science and Engineering (Data Science) student at IILM University (2023–2027, CGPA 8.00/10).",
    bullets: [
      "Core toolkit: SQL (PostgreSQL, MySQL, DuckDB, SQLite), Python (Pandas, NumPy, SciPy, Plotly), Power BI + DAX and Excel / Power Query.",
      "Flagship work: Finance360 — reconciled 5 years of HUL financials and caught a 360.56% → 1.98% DAX filter-context error; also 99,441-order e-commerce analytics, retail win-back segmentation, an AI Citizen Assistant RAG capstone and a hospital readmission model.",
      "Experience: Data Science Intern at YBI Foundation (May–July 2023). Certifications: IBM Data Science Professional Certificate and Deloitte Data Analytics Virtual Experience.",
      "Currently open to entry-level Data Analyst, BI Analyst and Reporting Analyst roles.",
    ],
    links: [
      { label: "About section", href: "/#about" },
      { label: "Download Resume PDF", href: "/resume/Anushka_Data_Analyst_Resume.pdf", external: true },
    ],
    followUps: ["What projects have you built?", "What are your strongest skills?", "What role are you looking for?"],
  },
  {
    id: "all-projects",
    intent: "list all portfolio projects",
    keywords: [
      "all projects",
      "projects",
      "project list",
      "list of projects",
      "featured projects",
      "show projects",
      "what projects",
      "your work",
      "portfolio projects",
      "case studies",
      "which projects",
      "tell me about your projects",
    ],
    synonyms: ["repositories", "repos", "portfolio work", "build", "built", "github projects"],
    answer:
      "Anushka's portfolio has five verified, repository-backed case studies — each with a full write-up, real screenshots, code excerpts and stated limitations.",
    bullets: [
      "01 Finance360 — HUL FY21–FY25 financial intelligence & working capital early-warning system (PostgreSQL, Python, Excel, Power BI / 66 DAX measures). Flagship.",
      "02 E-Commerce Revenue & Retention Analytics — 99,441 Olist orders, join fan-out fixed, late deliveries 2.57★ vs 4.29★ (p < 0.0001).",
      "03 Retail Customer Win-Back Analytics — RFM segmentation of 5,852 customers, 831 at-risk (£1.44M historical spend), cancellation audit 3.65% → 2.43%.",
      "04 AI Citizen Assistant — team capstone: bilingual welfare-scheme finder + document intelligence (RAG with chunking, embeddings, ChromaDB/MiniLM locally, Gemini embeddings hosted, BM25 + RRF).",
      "05 Hospital Readmission Risk Analytics — 99,343 eligible diabetic stays, 0.6644 ROC-AUC, 37.9% recall at top 20% calling capacity (educational prototype, not clinically validated).",
    ],
    links: [
      { label: "Browse all projects", href: "/#work" },
      { label: "GitHub profile", href: "https://github.com/ANUSHKA13102003", external: true },
    ],
    followUps: ["Walk me through Finance360.", "What is your strongest technical project?", "Explain the e-commerce join problem."],
  },
  {
    id: "skills-tools",
    intent: "skills and technology stack",
    keywords: [
      "skills",
      "skill",
      "tools",
      "technologies",
      "tech stack",
      "sql",
      "python",
      "power bi",
      "powerbi",
      "excel",
      "dax",
      "tableau",
      "pandas",
      "numpy",
      "duckdb",
      "postgresql",
      "mysql",
      "sqlite",
      "scipy",
      "plotly",
      "streamlit",
      "flask",
      "fastapi",
      "pytest",
    ],
    synonyms: ["technical skills", "software", "stack", "proficiency", "expertise", "libraries", "tools used", "programming"],
    answer:
      "Anushka's core stack is SQL, Python and Power BI, used across five verifiable projects rather than listed as abstract skills.",
    bullets: [
      "SQL & databases: PostgreSQL, MySQL, DuckDB, SQLite — CTEs, LAG()/NTILE() window functions, join-grain pre-aggregation and top-N aggregations.",
      "Python & analytics: Pandas, NumPy, SciPy hypothesis tests, Matplotlib/Seaborn/Plotly, exploratory analysis, pytest data-validation checks.",
      "Business Intelligence: Power BI, DAX filter-context debugging, Excel + Power Query, Streamlit, Tableau, KPI reconciliation.",
      "AI & workflow: RAG / hybrid retrieval (BM25 + embeddings), document OCR, PII redaction, Flask/FastAPI, n8n automation, Git & GitHub Actions CI.",
    ],
    links: [
      { label: "Skills section", href: "/#skills" },
      { label: "SQL 50 practice repo", href: "https://github.com/ANUSHKA13102003/sql-50-leetcode", external: true },
    ],
    followUps: ["What SQL problem did you solve?", "What is your strongest technical project?"],
  },
  {
    id: "education",
    intent: "education background",
    keywords: [
      "education",
      "university",
      "college",
      "degree",
      "btech",
      "b.tech",
      "cgpa",
      "gpa",
      "iilm",
      "student",
      "academic",
      "graduation",
      "expected",
      "2027",
      "course",
    ],
    synonyms: ["studying", "final year", "undergraduate", "qualification", "academics"],
    answer:
      "Anushka is pursuing a B.Tech in Computer Science and Engineering (Data Science) at IILM University, Greater Noida (August 2023 – August 2027 expected), with a current CGPA of 8.00 / 10.",
    bullets: [
      "Degree: B.Tech, Computer Science and Engineering (Data Science) — IILM University, Greater Noida.",
      "Period: August 2023 – August 2027 (expected); CGPA 8.00 / 10.",
      "All education details are taken directly from her verified resume.",
    ],
    links: [{ label: "Download Resume PDF", href: "/resume/Anushka_Data_Analyst_Resume.pdf", external: true }],
    followUps: ["What internship experience do you have?", "What certifications do you hold?"],
  },
  {
    id: "experience",
    intent: "internship and work experience",
    keywords: [
      "experience",
      "internship",
      "intern",
      "interned",
      "ybi",
      "foundation",
      "work history",
      "job history",
      "worked at",
    ],
    synonyms: ["practical experience", "company", "remote", "responsibilities", "employment"],
    answer:
      "Anushka's work experience is a Data Science Internship at YBI Foundation (May–July 2023, remote).",
    bullets: [
      "Role: Data Science Intern — YBI Foundation (May 2023 – July 2023).",
      "Identified patterns and data-quality issues across structured datasets through exploratory data analysis (EDA) in Python.",
      "Supported data-driven decisions by preparing analytical reports and documenting repeatable data-processing workflows.",
    ],
    links: [{ label: "Experience section", href: "/#experience" }],
    followUps: ["What is your education background?", "What certifications do you hold?", "What role are you looking for?"],
  },
  {
    id: "certifications-achievements",
    intent: "certifications and awards",
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "certificates",
      "ibm",
      "deloitte",
      "forage",
      "credential",
      "credentials",
      "achievement",
      "achievements",
      "award",
      "akshar",
      "bhushan",
      "recognition",
    ],
    synonyms: ["courses", "certified", "honours", "honors", "prize", "competition"],
    answer:
      "Anushka holds two certifications and one verified award, all taken from her resume.",
    bullets: [
      "IBM Data Science Professional Certificate — IBM (Python, SQL, data analysis, visualization & applied data science foundations).",
      "Deloitte Data Analytics Virtual Experience — Deloitte (Forage) (data analysis, forensic reasoning & structured business reporting).",
      "Akshar Bhushan Award — Top 42 out of 5,000+ participants in a district-level letter-writing competition.",
    ],
    links: [
      { label: "Certifications section", href: "/#certifications" },
      { label: "Download Resume PDF", href: "/resume/Anushka_Data_Analyst_Resume.pdf", external: true },
    ],
    followUps: ["What education do you have?", "What internship experience do you have?"],
  },
  {
    id: "contact-details",
    intent: "contact information",
    keywords: [
      "contact",
      "email",
      "phone",
      "phone number",
      "contact number",
      "reach",
      "connect",
      "where is anushka",
      "location",
      "city",
      "based",
      "address",
    ],
    synonyms: ["get in touch", "hire anushka", "call", "email address", "linkedin", "mobile"],
    answer:
      "You can reach Anushka directly by email or phone — she is based in Greater Noida, India.",
    bullets: [
      "Email: its.anushka869@gmail.com",
      "Phone: +91-7497896940",
      "LinkedIn: linkedin.com/in/anushka-data-analyst · GitHub: github.com/ANUSHKA13102003 · LeetCode: leetcode.com/u/optimizer86",
    ],
    links: [
      { label: "Email Anushka", href: "mailto:its.anushka869@gmail.com", external: true },
      { label: "LinkedIn Profile", href: "https://www.linkedin.com/in/anushka-data-analyst/", external: true },
      { label: "Contact section", href: "/#contact" },
    ],
    followUps: ["Are you open to entry-level roles?", "Where can I download the resume?"],
  },
  {
    id: "profiles-links",
    intent: "github linkedin leetcode profiles",
    keywords: [
      "github",
      "leetcode",
      "linkedin",
      "profile",
      "profiles",
      "links",
      "socials",
      "repo",
      "repositories",
      "code profile",
    ],
    synonyms: ["social", "coding profiles", "github profile", "github handle"],
    answer:
      "All of Anushka's public profiles are listed below — every project case study also links directly to its GitHub repository.",
    bullets: [
      "GitHub: github.com/ANUSHKA13102003 — portfolio source is in the anushka-data-analyst-portfolio repository.",
      "LinkedIn: linkedin.com/in/anushka-data-analyst",
      "LeetCode: leetcode.com/u/optimizer86 — SQL 50 practice solutions are on GitHub too.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/ANUSHKA13102003", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/anushka-data-analyst/", external: true },
      { label: "LeetCode", href: "https://leetcode.com/u/optimizer86/", external: true },
    ],
    followUps: ["What projects have you built?", "How can I contact you?"],
  },
  {
    id: "why-hire",
    intent: "strengths and fit",
    keywords: [
      "why should we hire",
      "why hire",
      "why you",
      "strengths",
      "strength",
      "good fit",
      "fit for",
      "what makes you",
      "differentiate",
      "weakness",
      "weaknesses",
      "soft skills",
      "communication",
      "teamwork",
    ],
    synonyms: ["candidate", "value", "qualities", "recommendation", "stand out", "improve"],
    answer:
      "The case for hiring Anushka is evidence of careful verification rather than inflated claims — every number she presents is reconciled and every limitation is stated.",
    bullets: [
      "Proven root-cause debugging: caught a Power BI DAX filter-context error that reported FY25 revenue growth as 360.56% instead of the verified 1.98%, then re-checked it in SQL, Python and DAX.",
      "Data-integrity care: prevented e-commerce join fan-out and separated same-day split carts from true repeat customers; documented what each dataset cannot show.",
      "Clear communication: executive reports, STAR case studies with plain-English explanations, and an Akshar Bhushan Award (top 42 of 5,000+) for writing.",
      "Honest about limits: she is a fresher — no full-time production experience yet — but internships, 5 end-to-end projects and reproducible pipelines show she is ready to contribute from day one.",
    ],
    links: [{ label: "See selected work", href: "/#work" }, { label: "Contact Anushka", href: "mailto:its.anushka869@gmail.com", external: true }],
    followUps: ["What is your strongest technical project?", "What role are you looking for?"],
  },
  {
    id: "interests-goals",
    intent: "career interests and goals",
    keywords: [
      "interests",
      "interest",
      "career interests",
      "career goals",
      "goals",
      "automation",
      "workflow automation",
      "data engineering",
      "business intelligence",
      "ai automation",
      "aspiration",
      "aspirations",
      "what do you want",
    ],
    synonyms: ["focus areas", "passion", "goals", "direction", "target"],
    answer:
      "Anushka's primary goal is an entry-level Data Analyst role. Her secondary interests are Business Intelligence, junior Data Engineering and AI workflow automation.",
    bullets: [
      "Primary identity: Data Analyst (Fresher) — investigating business problems, validating data and turning complex datasets into reliable insights.",
      "Secondary interests: Business Intelligence reporting and dashboards; junior data engineering and SQL pipelines; AI workflow automation with grounded retrieval.",
      "Open to roles: Entry-Level Data Analyst, Junior Data Analyst, Business Intelligence Analyst, Reporting Analyst, Junior Business Analyst.",
    ],
    links: [{ label: "About section", href: "/#about" }],
    followUps: ["What role are you looking for?", "What are your strongest skills?"],
  },
  {
    id: "salary-start",
    intent: "salary expectation and joining",
    keywords: [
      "salary",
      "ctc",
      "compensation",
      "pay",
      "package",
      "expected salary",
      "notice period",
      "start date",
      "joining",
      "when can you join",
      "relocate",
      "relocation",
    ],
    synonyms: ["expected ctc", "availability to join", "joining date", "stipend"],
    answer:
      "Anushka has not published a fixed salary expectation or notice period — those are best discussed directly with her.",
    bullets: [
      "She is a fresher, currently open to entry-level Data Analyst and BI roles.",
      "For compensation, joining date or relocation questions, email its.anushka869@gmail.com or call +91-7497896940.",
    ],
    links: [
      { label: "Email Anushka", href: "mailto:its.anushka869@gmail.com", external: true },
      { label: "Contact section", href: "/#contact" },
    ],
    followUps: ["What role are you looking for?", "Where can I download the resume?"],
  },
];

export interface AssistantResponse {
  entry: KnowledgeEntry | null;
  answer: string;
  bullets?: string[];
  links?: KnowledgeEntry["links"];
  followUps: string[];
}

export function queryKnowledgeBase(
  input: string,
  currentProjectSlug?: string
): AssistantResponse {
  const raw = input.toLowerCase().trim();
  const normalized = raw.replace(/[^\w\s.%₹£/-]/g, " ").replace(/\s+/g, " ").trim();
  const tokens = normalized.split(" ").filter(Boolean);

  if (!normalized) {
    return {
      entry: null,
      answer:
        "Ask me about any project (Finance360, E-Commerce, Retail Win-Back, AI Citizen Assistant, Hospital Risk), a specific SQL/DAX problem, or Anushka's background, skills and target roles.",
      followUps: DEFAULT_SUGGESTED_QUESTIONS.slice(0, 4),
    };
  }

  // Small talk
  if (/^(hi|hello|hey|namaste|namaskar|good (morning|afternoon|evening))\b/.test(normalized)) {
    return {
      entry: null,
      answer:
        "Hello! I'm Ask Anushka — a portfolio guide backed by her verified projects and resume. What would you like to know?",
      followUps: [
        "Tell me about Anushka.",
        "What projects have you built?",
        "What are your strongest skills?",
        "What role are you looking for?",
      ],
    };
  }
  if (/^(thanks|thank you|great|awesome|perfect|nice|cool)\b/.test(normalized) && tokens.length <= 5) {
    return {
      entry: null,
      answer: "You're welcome — happy to dig into any project, skill or experience in more detail.",
      followUps: DEFAULT_SUGGESTED_QUESTIONS.slice(0, 4),
    };
  }

  const matchTerm = (term: string): boolean => {
    if (term.length <= 3) {
      return new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(normalized);
    }
    if (normalized.includes(term)) return true;
    // Light stemming so "project" matches "projects", "skill" matches "skills".
    return tokens.some(
      (t) =>
        t.length >= 3 &&
        (term.startsWith(t) || t.startsWith(term) || `${t}s` === term || `${term}s` === t)
    );
  };

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;

    for (const kw of entry.keywords) {
      if (matchTerm(kw)) {
        score += kw.length > 6 ? 4 : 2.5;
      }
    }

    for (const syn of entry.synonyms) {
      if (matchTerm(syn)) {
        score += 2;
      }
    }

    if (
      currentProjectSlug &&
      entry.projectSlug === currentProjectSlug &&
      (normalized.includes("this") ||
        normalized.includes("project") ||
        normalized.includes("here") ||
        normalized.includes("explain") ||
        normalized.includes("metric"))
    ) {
      score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return {
      entry: bestEntry,
      answer: bestEntry.answer,
      bullets: bestEntry.bullets,
      links: bestEntry.links,
      followUps: bestEntry.followUps ?? DEFAULT_SUGGESTED_QUESTIONS.slice(0, 3),
    };
  }

  // No strong match: give a useful overview instead of a dead end.
  return {
    entry: null,
    answer:
      "I don't have that exact specific in Anushka's verified portfolio data, so I won't guess. Here is the short version — ask me about any project, skill, education, internship, certification or role to go deeper.",
    bullets: [
      "Entry-level Data Analyst (Fresher) based in Greater Noida, India — B.Tech CSE (Data Science), IILM University, 2027 expected, CGPA 8.00/10.",
      "Core stack: SQL, Python, Power BI + DAX, Excel; applied AI includes RAG and document intelligence.",
      "Flagship project: Finance360 — caught a 360.56% → 1.98% DAX reporting error across HUL FY21–FY25 financials.",
      "For anything not covered here, reach Anushka directly: its.anushka869@gmail.com · +91-7497896940.",
    ],
    links: [
      { label: "Explore Featured Projects", href: "/#work" },
      { label: "Email Anushka Directly", href: "mailto:its.anushka869@gmail.com", external: true },
    ],
    followUps: DEFAULT_SUGGESTED_QUESTIONS.slice(0, 4),
  };
}
