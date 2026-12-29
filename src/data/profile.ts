import { SkillGroup } from "@/types/portfolio";

export const PROFILE = {
  name: "Anushka",
  role: "Data Analyst",
  secondaryLabel: "DATA ANALYST / BUSINESS INTELLIGENCE",
  availability: "Open to Entry-Level Data Analyst Opportunities",
  experienceLevel: "Fresher / Entry-level",
  location: "Greater Noida, India",
  email: "its.anushka869@gmail.com",
  phone: "+91-7497896940",
  resumeUrl: "/resume/Anushka_Data_Analyst_Resume.pdf",
  portraitUrl: "/images/anushka-portrait.jpg",
  siteUrl: "https://anushka-data-portfolio.vercel.app",
  links: {
    linkedin: "https://www.linkedin.com/in/anushka-data-analyst/",
    github: "https://github.com/ANUSHKA13102003",
    leetcode: "https://leetcode.com/u/optimizer86/",
  },
  hero: {
    headlineStart: "I check the number before you",
    headlineItalic: "trust it.",
    supportingHeadline:
      "Data Analyst who investigates business problems, validates data and turns complex datasets into reliable insights using SQL, Python and Power BI.",
    description:
      "Entry-level Data Analyst · Business Intelligence · Greater Noida, India",
  },
  about: {
    headline: "Curious about the numbers. Focused on the decisions behind them.",
    paragraphs: [
      "I'm Anushka, a final-year B.Tech Computer Science and Engineering (Data Science) student at IILM University, Greater Noida. I like the moment a metric doesn't add up — then tracing it through SQL, Python and Power BI until the real story shows.",
      "Across my projects I've caught a Power BI measure inflating FY25 revenue growth from 1.98% to 360.56%, isolated two bulk orders skewing a retail cancellation rate from 2.43% to 3.65%, and fixed an e-commerce join that multiplied revenue. I'm looking for an entry-level Data Analyst role where careful investigation helps teams make better decisions.",
    ],
  },
  proofMetrics: [
    {
      value: "99,441",
      label: "E-Commerce Orders Analysed",
      context: "Olist marketplace · DuckDB SQL, Python & Power BI",
      badge: "Verified Cohort",
      tone: "teal" as const,
      href: "/projects/ecommerce-revenue-retention",
    },
    {
      value: "831",
      label: "At-Risk Customers Identified",
      context: "£1.44M historical spend · SQL NTILE(5) RFM model",
      badge: "Win-Back Priority",
      tone: "coral" as const,
      href: "/projects/retail-customer-winback",
    },
    {
      value: "360.56%",
      correctedValue: "1.98%",
      label: "DAX Reporting Discrepancy Caught",
      context:
        "Incorrect unfiltered DAX card vs. verified FY25 revenue growth — a filter-context error, not real growth.",
      badge: "Discrepancy Fixed",
      tone: "cobalt" as const,
      href: "/projects/finance360",
    },
  ],
  analyticalApproach: [
    {
      number: "01",
      title: "Understand",
      tagline: "Define the business question.",
      description:
        "Clarify what decision needs to be made, which metric actually represents the outcome, and what timeframe keeps comparisons fair.",
      exampleProject: "Finance360",
      exampleSlug: "finance360",
      exampleText:
        "Excluded FY26 (post-demerger) to keep HUL's FY21–FY25 financial comparison strictly comparable.",
      accent: "cobalt" as const,
    },
    {
      number: "02",
      title: "Investigate",
      tagline: "Explore the dataset and spot data-quality issues.",
      description:
        "Audit row grain, duplicates, nulls, outliers, and non-product records before running headline aggregations.",
      exampleProject: "Retail Win-Back",
      exampleSlug: "retail-customer-winback",
      exampleText:
        "Removed 34,335 exact duplicates and isolated two bulk orders reversed within 12–16 minutes.",
      accent: "coral" as const,
    },
    {
      number: "03",
      title: "Validate",
      tagline: "Check calculations, joins, assumptions and metric definitions.",
      description:
        "Reconcile KPIs independently across SQL, Python, and DAX, pre-aggregate before joining, and test edge cases like zero denominators.",
      exampleProject: "E-Commerce Analysis",
      exampleSlug: "ecommerce-revenue-retention",
      exampleText:
        "Pre-aggregated items, payments, and reviews to 1 row per order to prevent many-to-many join fan-out.",
      accent: "teal" as const,
    },
    {
      number: "04",
      title: "Interpret",
      tagline: "Identify patterns, anomalies and business implications.",
      description:
        "Separate correlation from causation, test statistical significance, and focus on drivers that actually change a business decision.",
      exampleProject: "E-Commerce Analysis",
      exampleSlug: "ecommerce-revenue-retention",
      exampleText:
        "Linked late deliveries to 2.57 vs 4.29 star reviews (Welch's t-test, p < 0.0001) and flagged AL, MA & PI.",
      accent: "amber" as const,
    },
    {
      number: "05",
      title: "Communicate",
      tagline: "Present clear insights and actionable recommendations.",
      description:
        "Lead with the finding, show the supporting proof, and state limitations honestly so stakeholders can trust what to do next.",
      exampleProject: "AI Citizen Assistant",
      exampleSlug: "ai-citizen-assistant",
      exampleText:
        "Surfaced page-cited document extraction and verified .gov.in links in plain English and Hindi.",
      accent: "cobalt" as const,
    },
  ],
  qualities: [
    {
      title: "Root-cause rigor",
      evidence:
        "Traced Finance360's 360.56% card error to multi-year numerator aggregation vs. single-year denominator in DAX.",
    },
    {
      title: "Attention to table grain",
      evidence:
        "Separated 786 same-day split-cart Olist buyers from true repeat purchasers across distinct calendar dates.",
    },
    {
      title: "Structured communication",
      evidence:
        "Akshar Bhushan Award (Top 42 of 5,000+) reflected in clear executive reports, documentation, and interview walkthroughs.",
    },
    {
      title: "Honest about limits",
      evidence:
        "Every repo separates verified actuals from illustrative assumptions and never equates historical spend with recovered revenue.",
    },
  ],
  experience: [
    {
      role: "Data Science Intern",
      company: "YBI Foundation",
      period: "May 2023 – July 2023",
      location: "Remote",
      bullets: [
        "Identified patterns and data-quality issues across structured datasets through exploratory data analysis (EDA) in Python.",
        "Supported data-driven decisions by preparing analytical reports and documenting repeatable data-processing workflows.",
      ],
      note: "Verified from resume. Separate academic Android prototype (StopScroll) is linked under additional GitHub work.",
    },
  ],
  education: {
    degree: "B.Tech, Computer Science and Engineering (Data Science)",
    institution: "IILM University, Greater Noida",
    period: "August 2023 – August 2027 (Expected)",
    score: "CGPA: 8.00 / 10",
    location: "Greater Noida, India",
  },
  certifications: [
    {
      title: "IBM Data Science Professional Certificate",
      issuer: "IBM",
      focus: "Python, SQL, data analysis, visualization & applied data science foundations.",
    },
    {
      title: "Deloitte Data Analytics Virtual Experience",
      issuer: "Deloitte (Forage)",
      focus: "Data analysis, forensic reasoning & structured business reporting.",
    },
  ],
  achievement: {
    title: "Akshar Bhushan Award",
    detail: "Top 42 of 5,000+ participants in a district-level letter-writing competition.",
  },
  contact: {
    headline: "Let's talk data.",
    copy: "Open to entry-level Data Analyst and Business Intelligence roles. Based in Greater Noida, India.",
    targetRoles: [
      "Entry-Level Data Analyst",
      "Junior Data Analyst",
      "Business Intelligence Analyst",
      "Reporting Analyst",
      "Junior Business Analyst",
    ],
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "sql",
    category: "SQL & Databases",
    description:
      "Writing auditable analytical queries across relational and embedded engines with careful attention to join grain.",
    accent: "cobalt",
    items: [
      { name: "PostgreSQL", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "MySQL", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "DuckDB", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "SQLite", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
      { name: "Joins & Pre-aggregation", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "CTEs & Subqueries", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Window Functions (LAG, NTILE)", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
      { name: "Top-N & Aggregations", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
    ],
  },
  {
    id: "python",
    category: "Python & Analytics",
    description:
      "Reproducible cleaning pipelines, exploratory data analysis, statistical tests, and automated KPI checks.",
    accent: "teal",
    items: [
      { name: "Python", evidenceProjectSlug: "finance360", evidenceLabel: "All projects" },
      { name: "Pandas", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "NumPy", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "SciPy (Hypothesis Tests)", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "Matplotlib & Seaborn", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Plotly", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
      { name: "EDA & Data Cleaning", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
      { name: "Data Validation (pytest)", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
    ],
  },
  {
    id: "bi",
    category: "Business Intelligence",
    description:
      "Executive-ready dashboards backed by reconciled formulas and explicit filter-context verification.",
    accent: "amber",
    items: [
      { name: "Power BI", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "DAX (Filter Context)", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Microsoft Excel (Power Query)", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Tableau" },
      { name: "KPI Reporting & Reconciliation", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Dashboard Development", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "Financial Reporting", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Streamlit", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
    ],
  },
  {
    id: "business",
    category: "Business Analytics",
    description:
      "Connecting metrics to operational questions, customer behavior, and measurable decision trade-offs.",
    accent: "coral",
    items: [
      { name: "RFM Segmentation", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
      { name: "Customer Retention & Cohorts", evidenceProjectSlug: "ecommerce-revenue-retention", evidenceLabel: "E-Commerce" },
      { name: "Root-Cause Investigation", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Trend & Variance Analysis", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Financial Ratio Analysis", evidenceProjectSlug: "finance360", evidenceLabel: "Finance360" },
      { name: "Reporting Accuracy & QA", evidenceProjectSlug: "retail-customer-winback", evidenceLabel: "Retail Win-Back" },
    ],
  },
  {
    id: "ai",
    category: "AI & Workflow Automation",
    description:
      "Grounded retrieval, document extraction, deterministic verification, and workflow integration.",
    accent: "cobalt",
    items: [
      { name: "RAG & Hybrid Retrieval (BM25 + Embeddings)", evidenceProjectSlug: "ai-citizen-assistant", evidenceLabel: "Citizen Assistant" },
      { name: "Document Intelligence (PDF / OCR)", evidenceProjectSlug: "ai-citizen-assistant", evidenceLabel: "Citizen Assistant" },
      { name: "PII Redaction & Grounding", evidenceProjectSlug: "ai-citizen-assistant", evidenceLabel: "Citizen Assistant" },
      { name: "n8n Workflow Automation" },
      { name: "REST APIs (FastAPI / Flask)", evidenceProjectSlug: "hospital-readmission-risk", evidenceLabel: "Hospital Risk" },
      { name: "Git, GitHub & CI", evidenceProjectSlug: "ai-citizen-assistant", evidenceLabel: "All repos" },
    ],
  },
];
