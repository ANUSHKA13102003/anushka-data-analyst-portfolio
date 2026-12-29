import { AdditionalProject, CaseStudy } from "@/types/portfolio";

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "finance360",
    number: "01",
    domain: "Financial Analytics · Flagship",
    title: "Finance360 — HUL Financial Intelligence & Working Capital Early Warning System",
    shortTitle: "Finance360",
    roleLabel: "Flagship Project · Individual End-to-End",
    accent: "cobalt",
    tagline:
      "Reconciling 5 years of audited FMCG financials across PostgreSQL, Python, Excel, and 66 Power BI DAX measures — and catching a 360.56% filter-context reporting error.",
    businessProblem:
      "Income-statement growth can hide weakening cash flow and tightening liquidity. Reporting must show the underlying working-capital trend without misleading filter-context calculations.",
    keyFindingLabel: "DAX Filter-Context Fix",
    keyFindingValue: "360.56% → 1.98%",
    keyFindingDetail:
      "Flagged a 23.16% FY25 operating cash flow decline despite +1.98% revenue growth, and resolved an unfiltered KPI card error.",
    dataCheck:
      "Reconciliation check: FY25 revenue growth recomputed independently in PostgreSQL, Python and DAX — all three return 1.98%, while the unfiltered 360.56% card summed five years over a one-year denominator.",
    stack: ["PostgreSQL", "Python", "Excel", "Power BI", "DAX", "pytest"],
    dataset: {
      source: "Hindustan Unilever Limited (HUL) Integrated Annual Reports",
      size: "5 audited consolidated years (Ind AS, ₹ crore)",
      period: "FY21–FY25 (strictly pre-demerger)",
    },
    repoUrl:
      "https://github.com/ANUSHKA13102003/hul-financial-performance-working-capital-analytics",
    primaryScreenshot: {
      src: "/images/projects/finance360-overview.png",
      alt: "Finance360 Power BI Executive Overview dashboard showing HUL FY21–FY25 KPIs",
      caption: "Power BI Executive Overview — reconciled FY25 snapshot after fixing DAX filter context.",
      label: "Power BI · Page 1 of 5",
    },
    screenshots: [
      {
        src: "/images/projects/finance360-overview.png",
        alt: "Finance360 Executive Overview page in Power BI",
        caption: "Executive Overview: FY25 Revenue ₹63,121 Cr (+1.98% YoY), PAT ₹10,671 Cr, OCF ₹11,886 Cr (-23.16% YoY).",
        label: "Executive Overview",
      },
      {
        src: "/images/projects/finance360-profitability.png",
        alt: "Finance360 Profitability and Financial Performance dashboard page",
        caption: "Profitability & Performance: Derived EBITDA margin (23.53%) and cost leverage comparison across FY21–FY25.",
        label: "Profitability",
      },
      {
        src: "/images/projects/finance360-working-capital.png",
        alt: "Finance360 Working Capital and Cash Flow dashboard page",
        caption: "Working Capital & Cash Flow: Current ratio compression (1.66x → 1.33x), DSO lengthening, and negative CCC (-60.1 days).",
        label: "Working Capital",
      },
      {
        src: "/images/projects/finance360-intelligence.png",
        alt: "Finance360 Management Intelligence and Scenarios page",
        caption: "Management Intelligence: 5-indicator rule-based monitoring engine and clearly labelled sensitivity scenarios.",
        label: "Early Warning",
      },
    ],
    metrics: [
      {
        label: "FY25 Revenue",
        value: "₹63,121 Cr",
        note: "+1.98% YoY · 7.64% FY21–25 CAGR",
      },
      {
        label: "FY25 Operating Cash Flow",
        value: "−23.16%",
        note: "₹15,469 Cr → ₹11,886 Cr (OCF/PAT 1.50x → 1.11x)",
        tone: "warning",
      },
      {
        label: "Incorrect DAX Card",
        value: "360.56%",
        note: "Reporting bug caught before publishing",
        tone: "warning",
      },
      {
        label: "Corrected YoY Growth",
        value: "1.98%",
        note: "Verified across SQL = Python = DAX",
        tone: "positive",
      },
    ],
    star: {
      situation:
        "A business can report positive revenue and net-profit growth while operating cash flow quietly drops. HUL's consolidated FY25 results showed exactly that pattern — and an unfiltered Power BI card initially hid the true growth rate behind a 360.56% filter-context error.",
      task:
        "Build a reliable, auditable financial intelligence and working-capital early-warning system across SQL, Python, Excel, and Power BI where every single KPI reconciles across tools.",
      action: [
        "Modeled 5 years (FY21–FY25) of audited Ind AS consolidated financial statements into a 3-table PostgreSQL schema with CHECK constraints.",
        "Computed every KPI independently in PostgreSQL SQL (CTEs, LAG, NULLIF), Python (src/metrics.py), and 66 Power BI DAX measures, verified by 9 automated pytest tests.",
        "Built a 5-sheet live-formula Excel workbook (104 formulas) and a 5-page Power BI report with a 5-indicator rule-based monitoring engine.",
        "Traced the 360.56% Executive Overview error to an unfiltered numerator summing all 5 years (₹285,071 Cr) divided by a single-year FY24 denominator (₹61,896 Cr).",
        "Anchored Executive Snapshot cards, YoY measures, balance-sheet stock metrics, and variance cards to MAX(reporting_periods[period_end_date]) and added a regression test.",
      ],
      result: [
        "FY25 Operating Cash Flow declined 23.16% (₹15,469 Cr → ₹11,886 Cr) and Free Cash Flow fell 24.06%, despite +1.98% revenue growth and +3.78% PAT growth.",
        "Current Ratio compressed from 1.66x (FY24) to 1.33x (FY25) as current liabilities grew +28.4% faster than current assets (+3.4%).",
        "Receivable Days (DSO) lengthened every year from 13.9 days (FY22) to 19.7 days (FY25) even as HUL maintained a negative Cash Conversion Cycle (-60.1 days) via 130.1 payable days.",
        "Eliminated a 0.1-day CCC rounding discrepancy and corrected the 360.56% DAX card to 1.98%, achieving exact 3-way reconciliation (DAX = SQL = Python).",
      ],
      businessImplication: [
        "Headline earnings alone miss profit-to-cash conversion slippage; tracking OCF/PAT alongside receivable aging surfaces cash bottlenecks early.",
        "Unfiltered BI cards fail silently when flow metrics (revenue) and point-in-time metrics (previous year, balance-sheet stocks) resolve filter context differently.",
        "Always anchor financial KPI cards to the latest reporting period and cross-verify BI outputs against an independent SQL/Python calculation.",
      ],
    },
    technicalDeepDive: {
      title: "Root Cause: Why DAX Output 360.56% Instead of 1.98%",
      points: [
        {
          heading: "The Silent Math Bug",
          detail:
            "With no fiscal-year slicer selected, [Total Revenue (₹ Cr)] summed FY21–FY25 (₹285,071 Cr), while [Previous Year Revenue (₹ Cr)] resolved MAX(period_end_date) (FY25) and stepped back one year to FY24 only (₹61,896 Cr). Result: (285,071 − 61,896) / 61,896 = 360.56%.",
        },
        {
          heading: "The Filter-Context Fix",
          detail:
            "Anchored YoY numerators, balance-sheet stock measures (Current Ratio, Trade Receivables), and Page 3 variance cards to MAX(reporting_periods[period_end_date]) so unfiltered views default cleanly to FY25 while still updating dynamically when any single year is sliced.",
        },
        {
          heading: "Unrounded CCC Alignment",
          detail:
            "Aligned Cash Conversion Cycle (DIO + DSO − DPO) in SQL and Python to compute from unrounded intermediate days before rounding to 1 decimal, removing a 0.1-day drift versus Power BI DAX.",
        },
        {
          heading: "No Silent Zero Fabrication",
          detail:
            "FY21 average-balance working-capital ratios remain BLANK / NULL / NaN because FY20 opening balances lie outside the 5-year dataset — never replaced silently with zeros.",
        },
      ],
    },
    codeSnippet: {
      title: "Cash-Flow Divergence Flag in PostgreSQL",
      language: "sql",
      sourcePath: "hul-financial-performance-working-capital-analytics/sql/analysis.sql",
      explanation:
        "Uses a CTE with LAG() window functions and NULLIF() zero-denominator protection to flag years where revenue rises while operating cash flow falls.",
      code: `WITH cash_base AS (
    SELECT
        p.fiscal_year,
        f.revenue_from_operations,
        f.profit_after_tax,
        f.operating_cash_flow,
        (f.operating_cash_flow - f.capital_expenditure) AS free_cash_flow,
        LAG(f.revenue_from_operations) OVER (ORDER BY p.period_end_date) AS prev_revenue,
        LAG(f.operating_cash_flow)     OVER (ORDER BY p.period_end_date) AS prev_ocf
    FROM financial_actuals f
    JOIN reporting_periods p ON f.fiscal_year = p.fiscal_year
)
SELECT
    fiscal_year,
    ROUND(operating_cash_flow / NULLIF(profit_after_tax, 0), 2) AS ocf_to_pat_ratio,
    ROUND((operating_cash_flow - prev_ocf) / NULLIF(prev_ocf, 0) * 100, 2) AS ocf_growth_pct,
    CASE
        WHEN prev_revenue IS NULL THEN 'Base Year'
        WHEN revenue_from_operations > prev_revenue AND operating_cash_flow < prev_ocf
        THEN 'WARNING: Revenue Up, OCF Down'
        ELSE 'Aligned'
    END AS cash_divergence_flag
FROM cash_base;`,
    },
    chart: {
      type: "finance-trend",
      title: "FY21–FY25 Revenue vs. Operating Cash Flow (₹ Crore)",
      subtitle:
        "Verified consolidated actuals showing the FY25 divergence: Revenue rose +1.98% while OCF dropped −23.16%.",
      sourceNote: "Source: HUL Integrated Annual Reports (FY21–FY25), verified in sql/analysis.sql & src/metrics.py.",
    },
    limitations: [
      "Five annual observations support historical trend analysis and sensitivity checks, not econometric forecasting.",
      "FY26 is excluded because HUL demerged its Ice Cream business (Ind AS 105 Discontinued Operations); FY21–FY25 preserves a comparable perimeter.",
      "Annual reports do not separately disclose credit purchases, so COGS is used as a documented proxy in Payable Days.",
      "Illustrative budget variance (data/illustrative_budget.csv) and scenario inputs are hypothetical FP&A benchmarks, not HUL internal budgets.",
    ],
    recruiterTakeaways: [
      "Financial KPI modeling across Income Statement, Balance Sheet & Cash Flow",
      "DAX filter-context debugging (360.56% → 1.98%)",
      "3-way reconciliation verified by 9/9 automated pytest tests",
      "PostgreSQL CTEs, LAG(), NULLIF(), Excel (104 formulas), and 5-page Power BI",
    ],
    suggestedQuestions: [
      "Explain the DAX reporting discrepancy.",
      "Walk me through Finance360.",
      "How did you reconcile SQL, Python, and DAX in Finance360?",
    ],
  },
  {
    slug: "ecommerce-revenue-retention",
    number: "02",
    domain: "E-Commerce Analytics",
    title: "E-Commerce Revenue & Retention Analysis (Olist Marketplace)",
    shortTitle: "E-Commerce Retention",
    roleLabel: "Marketplace Analytics · Individual End-to-End",
    accent: "teal",
    tagline:
      "Analysing 99,441 Brazilian e-commerce orders to isolate join fan-out, measure true repeat behavior, and quantify how late deliveries drag reviews from 4.29 to 2.57 stars.",
    businessProblem:
      "Delivery delays, low repeat purchasing, and careless multi-table SQL joins can distort marketplace KPIs and hide operational priorities.",
    keyFindingLabel: "Delivery → Review Drop",
    keyFindingValue: "2.57 vs 4.29 ★",
    keyFindingDetail:
      "Late orders score 1.72 stars lower than on-time orders (p < 0.0001). Pre-aggregation prevented inflated revenue from join fan-out.",
    dataCheck:
      "Reconciliation check: 18/18 KPIs match exactly (max diff 0.0) across SQL, Python, Excel, Streamlit and Power BI; delivered order value R$15,422,461.77 agrees in all layers after order-grain pre-aggregation.",
    stack: ["DuckDB", "MySQL", "SQL", "Python", "SciPy", "Power BI", "Streamlit"],
    dataset: {
      source: "Olist Brazilian E-Commerce (Kaggle)",
      size: "99,441 orders · 93,358 unique delivered customers",
      period: "Jan 2017 – Aug 2018 analysis window (20 full months)",
      license: "CC BY-NC-SA 4.0",
    },
    repoUrl:
      "https://github.com/ANUSHKA13102003/ecommerce-revenue-retention-intelligence",
    primaryScreenshot: {
      src: "/images/projects/ecommerce-powerbi.png",
      alt: "Olist E-Commerce Power BI Executive Overview dashboard",
      caption: "Power BI Executive Overview — delivered order value, retention cohorts & delivery SLA impact.",
      label: "Power BI Overview",
    },
    screenshots: [
      {
        src: "/images/projects/ecommerce-powerbi.png",
        alt: "E-Commerce Revenue and Retention Power BI overview",
        caption: "5-page Power BI report built over 14 SQL scripts and 8 reconciled views (DuckDB / MySQL).",
        label: "Power BI Overview",
      },
      {
        src: "/images/projects/ecommerce-delivery-reviews.png",
        alt: "Chart comparing delivery delay versus customer review score",
        caption: "Delivery delay vs. review score: On-time orders average 4.29★ (n=87,998) vs Late orders at 2.57★ (n=7,826).",
        label: "Delivery vs. Reviews",
      },
      {
        src: "/images/projects/ecommerce-state-delays.png",
        alt: "Chart showing revenue and late-delivery rates by Brazilian state",
        caption: "State-level delay benchmark: AL (23.9% late), MA (19.7%) and PI (16.0%) flagged for carrier escalation.",
        label: "State Delay Rates",
      },
    ],
    metrics: [
      {
        label: "Orders Analysed",
        value: "99,441",
        note: "96,211 delivered in complete 20-month window",
      },
      {
        label: "Late-Delivery Reviews",
        value: "2.57 ★",
        note: "vs. 4.29 ★ on-time (Welch's t = 96.49, p < 0.0001)",
        tone: "warning",
      },
      {
        label: "True Repeat Rate",
        value: "2.16%",
        note: "2,015 of 93,358 buyers (2+ distinct purchase days)",
      },
      {
        label: "Top 10% Seller Share",
        value: "67%",
        note: "297 of 2,970 sellers drive majority of item value",
        tone: "accent",
      },
    ],
    star: {
      situation:
        "Joining Olist's raw orders, order_items, order_payments, and order_reviews tables directly produces many-to-many multiplication that inflates revenue. At the same time, multi-seller cart splits look like repeat orders unless carefully separated.",
      task:
        "Deliver an accurate view of marketplace revenue concentration, true repeat customer retention, and the operational cost of late deliveries.",
      action: [
        "Pre-aggregated order_items, order_payments, and order_reviews (latest review by timestamp) to strictly 1 row per order_id before joining.",
        "Restricted monthly trends and cohort matrices to Jan 2017 – Aug 2018 (20 complete months) to avoid sparse 2016 data and right-censored late-2018 fulfillment.",
        "Defined 'True Repeat' as 2+ delivered orders on 2+ distinct calendar days, separating 786 same-day split-cart customers from genuine returning buyers.",
        "Ran parametric (Welch's t-test) and non-parametric (Mann-Whitney U, Spearman ρ = −0.3054) tests across 95,824 orders with valid delivery and review records.",
        "Benchmarked regional late-delivery rates across Brazilian states and shipped 14 SQL scripts, 8 views, a 5-page Power BI report, and a Streamlit app.",
      ],
      result: [
        "Late orders averaged 2.57 stars (n = 7,826) vs. 4.29 stars for on-time orders (n = 87,998), a −1.72 star gap (p < 0.0001).",
        "Three states showed sharply elevated late-delivery rates for carrier escalation: AL (23.9%), MA (19.7%), and PI (16.0%) — versus 5.9% in SP.",
        "Only 2.16% of delivered customers (2,015 of 93,358) are true repeat buyers, yet repeat buyers spend 2x more (R$320.82 vs. R$160.76).",
        "Top 10% of sellers (297 of 2,970) account for 67% of item revenue, creating measurable merchant concentration risk.",
      ],
      businessImplication: [
        "Launch post-purchase retention campaigns targeted first at the 37,219 recent first-time buyers.",
        "Escalate carrier SLAs in AL, MA, and PI (and review RJ at 13.5% late vs. SP at 5.9%) to protect ratings before review scores dip.",
        "Monitor delay rate right next to review score as a leading indicator rather than reacting to falling ratings after the fact.",
      ],
    },
    technicalDeepDive: {
      title: "SQL Join Cardinality, Table Grain & Repeat-Buyer Rigor",
      points: [
        {
          heading: "Preventing Many-to-Many Fan-Out",
          detail:
            "A single Olist order can contain multiple line items, multiple installment payments, and more than one review. Joining raw tables directly multiplies order value across rows. Each child table is collapsed to 1 row per order_id inside CTEs/views first.",
        },
        {
          heading: "Revenue Proxy Governance (Rule D-1)",
          detail:
            "Tracked SUM(payment_value) (R$15.42M delivered order value proxy) separately from SUM(price) (R$13.22M merchandise value) and SUM(freight_value) (R$2.20M), never mislabelling checkout spend as Olist's net profit.",
        },
        {
          heading: "Custom Frequency Scoring vs. Naive NTILE(5)",
          detail:
            "Because 97.84% of customers have exactly 1 purchase day, naive NTILE(5) would randomly assign scores 1–5 to identical one-time buyers. Used explicit rule-based frequency tiers instead (1 day → 1, 2 days → 3, 3 → 4, 4+ → 5).",
        },
        {
          heading: "Association vs. Causation",
          detail:
            "Welch's t-test and Mann-Whitney U confirm strong statistical association (p < 0.0001), while documentation explicitly notes observational limits — correlation alone does not prove delivery delay is the sole cause of low ratings.",
        },
      ],
    },
    codeSnippet: {
      title: "Pre-Aggregating Order Grain Before Joining (Pattern)",
      language: "sql",
      sourcePath: "ecommerce-revenue-retention-intelligence/docs/methodology.md",
      explanation:
        "Enforcing 1:1 order_id grain across items, payments, and deduplicated reviews eliminates fan-out revenue inflation before computing cohort or delivery metrics.",
      code: `WITH item_agg AS (
    SELECT
        order_id,
        SUM(price)         AS merchandise_value,
        SUM(freight_value) AS freight_value
    FROM order_items
    GROUP BY order_id
),
payment_agg AS (
    SELECT order_id, SUM(payment_value) AS delivered_order_value
    FROM order_payments
    GROUP BY order_id
),
review_dedup AS (
    SELECT order_id, review_score
    FROM (
        SELECT
            order_id,
            review_score,
            ROW_NUMBER() OVER (
                PARTITION BY order_id
                ORDER BY review_answer_timestamp DESC, review_creation_date DESC
            ) AS rn
        FROM order_reviews
    ) r
    WHERE rn = 1
)
SELECT o.order_id, p.delivered_order_value, i.merchandise_value, r.review_score
FROM orders o
LEFT JOIN item_agg     i ON o.order_id = i.order_id
LEFT JOIN payment_agg  p ON o.order_id = p.order_id
LEFT JOIN review_dedup r ON o.order_id = r.order_id
WHERE o.order_status = 'delivered';`,
    },
    chart: {
      type: "ecommerce-reviews",
      title: "On-Time vs. Late Delivery Rating & Regional Delay Benchmark",
      subtitle:
        "Late deliveries average 2.57 stars vs. 4.29 on-time. AL (23.9%), MA (19.7%) and PI (16.0%) exceed SP (5.9%) sharply.",
      sourceNote: "Source: Olist dataset (n = 95,824 reviewed delivered orders), Welch's t = 96.49, p < 0.0001.",
    },
    limitations: [
      "Dataset contains no product cost, margin, or marketing spend data — profit and CAC/LTV cannot be calculated.",
      "Order value (payment_value) is a proxy for marketplace volume, not Olist's undisclosed commission revenue.",
      "Data ends in 2018 and predates Brazil's PIX instant-payment adoption.",
      "Delivery-to-review link establishes strong statistical association, not causal proof.",
    ],
    recruiterTakeaways: [
      "Prevents SQL join fan-out via strict order-grain pre-aggregation",
      "Questions misleading defaults (same-day split orders & naive NTILE)",
      "Combines DuckDB/MySQL SQL, SciPy hypothesis testing & Power BI",
      "Translates metrics into 3 specific carrier & retention actions",
    ],
    suggestedQuestions: [
      "Explain the e-commerce join problem.",
      "What SQL problem did you solve?",
      "Which three states had the highest late-delivery rates?",
    ],
  },
  {
    slug: "retail-customer-winback",
    number: "03",
    domain: "Retail & Customer Retention",
    title: "Retail Customer Win-Back & Cancellation Analytics",
    shortTitle: "Retail Win-Back",
    roleLabel: "Customer Analytics · Live Plotly Dashboard",
    accent: "coral",
    tagline:
      "Segmenting 5,852 retail customers over 1.03M cleaned SQLite rows — identifying 831 At-Risk accounts (£1.44M historical spend) and isolating two bulk reversals distorting cancellation rates.",
    businessProblem:
      "A few immediate bulk-order reversals can skew headline cancellation KPIs, while inactive high-value buyers sit buried inside millions of transaction rows.",
    keyFindingLabel: "Cancellation Rate Audit",
    keyFindingValue: "3.65% → 2.43%",
    keyFindingDetail:
      "Isolated 2 bulk orders (£245.7K combined) reversed within 12–16 minutes. Shortlisted 80 recurring products and 831 At-Risk customers.",
    dataCheck:
      "Self-join check: matched the two bulk sale invoices to their cancellation credit notes (12 and 16 minutes later) so the headline 3.65% stays intact and the outlier-adjusted 2.43% is shown beside it.",
    stack: ["SQL", "SQLite", "Python", "Plotly", "GitHub Pages"],
    dataset: {
      source: "UCI Machine Learning Repository — Online Retail II",
      size: "1,067,371 raw → 1,033,036 classified rows · 5,852 customers",
      period: "Dec 2009 – Dec 2011 (GBP)",
      license: "CC BY 4.0",
    },
    repoUrl:
      "https://github.com/ANUSHKA13102003/retail-customer-winback-analytics",
    liveUrl:
      "https://anushka13102003.github.io/retail-customer-winback-analytics/",
    primaryScreenshot: {
      src: "/images/projects/retail-overview.png",
      alt: "Retail Customer Win-Back Plotly Dashboard Overview tab",
      caption: "Live 3-tab Plotly dashboard generated directly from SQLite pipeline CSV outputs.",
      label: "Plotly Live Dashboard",
    },
    screenshots: [
      {
        src: "/images/projects/retail-overview.png",
        alt: "Retail analytics Overview tab",
        caption: "Overview: £18.93M net sales, headline vs. outlier-adjusted cancellation rate & monthly trend.",
        label: "Overview Tab",
      },
      {
        src: "/images/projects/retail-customers.png",
        alt: "Retail analytics Customers RFM segmentation tab",
        caption: "Customers Tab: RFM segments across 5,852 buyers — 831 At-Risk (£1.44M historical spend) & 1,463 Champions.",
        label: "RFM Customers",
      },
      {
        src: "/images/projects/retail-cancellations.png",
        alt: "Retail analytics Cancellations and Actions tab",
        caption: "Cancellations & Actions: 80 products meeting investigation threshold after removing 2 immediate bulk reversals.",
        label: "Cancellations & Actions",
      },
    ],
    metrics: [
      {
        label: "At-Risk Customers",
        value: "831",
        note: "Top quartile (208 buyers) holds £930.8K historical spend",
        tone: "warning",
      },
      {
        label: "At-Risk Historical Spend",
        value: "£1.44M",
        note: "8.79% of identified spend (NOT recovered revenue)",
      },
      {
        label: "Cancellation Distortion",
        value: "3.65% → 2.43%",
        note: "After isolating 2 reversed bulk orders (£245.7K)",
        tone: "positive",
      },
      {
        label: "Products Shortlisted",
        value: "80 SKUs",
        note: "Gross ≥ £5K, cancel ≥ £1K, rate > 2.43%",
      },
    ],
    star: {
      situation:
        "Across £19.64M in gross sales (39,516 orders), headline cancellations appeared to be £716,426 (3.65%). Meanwhile, marketing and ops teams lacked a ranked view of which inactive customers or recurring SKUs deserved investigation first.",
      task:
        "Build a clean SQL + Python pipeline that separates noise from recurring cancellation risk and segments identified customers for win-back prioritization.",
      action: [
        "Loaded both sheets of UCI Online Retail II (1,067,371 rows), removed 34,335 exact duplicates, separated non-product codes (postage, fees, manual entries, vouchers), and loaded 1,033,036 classified rows into SQLite.",
        "Matched sale invoices with cancellation credit notes using a self-join to detect bulk orders reversed within minutes.",
        "Segmented 5,852 identified customers via SQL NTILE(5) window functions and ordered CASE rules across Recency, Frequency, and Monetary value, plus M0–M12 cohort retention.",
        "Defined transparent investigation thresholds (gross sales ≥ £5,000, cancellation ≥ £1,000, rate > 2.43% adjusted baseline) and deployed a static 3-tab Plotly dashboard on GitHub Pages.",
      ],
      result: [
        "Two immediate reversals explained £245,653.20 of headline cancellations: invoice 581483/C581484 (£168,469.60, reversed in 12 min) and 541431/C541433 (£77,183.60, reversed in 16 min). Adjusted rate dropped from 3.65% to 2.43%.",
        "80 recurring products met the quality/fulfillment review threshold (£187,677.02 in cancellations), led by REGENCY CAKESTAND 3 TIER (£16,545.30 across 341 cancelled orders); Spain led market rates at 13.25%.",
        "831 At-Risk customers represent £1,437,519.98 (~£1.44M) in historical spend — with just the top quartile (208 buyers) accounting for £930,836.71.",
        "Repeat purchase rate stands at 72.35% (4,234 of 5,852 buyers), with 1,463 Champions generating £11.47M (70.12% of identified spend).",
      ],
      businessImplication: [
        "Prioritize win-back outreach on the top-quartile 208 At-Risk accounts (£930.8K historical spend) rather than blasting all 1,511 Lost accounts equally.",
        "Focus operations audits on the 80 recurring high-cancellation SKUs rather than chasing two one-off invoice reversals.",
        "Frame historical spend strictly as sizing opportunity — never report it as guaranteed or recovered revenue without campaign testing.",
      ],
    },
    technicalDeepDive: {
      title: "SQL Outlier Self-Join & NTILE(5) RFM Logic",
      points: [
        {
          heading: "Keeping Both Headline & Adjusted Rates",
          detail:
            "Outlier invoices 581483/C581484 and 541431/C541433 are NEVER silently deleted from headline totals (£716,426 / 3.65%). They are reported transparently alongside the underlying adjusted view (£470,773 / 2.43%) so leadership sees both numbers.",
        },
        {
          heading: "Ordered CASE Rules in RFM",
          detail:
            "Scores customers 1–5 with NTILE(5) OVER (ORDER BY recency_days DESC, customer_id ASC) for deterministic tie-breaking, then assigns Champions, Loyal, Potential Loyalists, At Risk, Lost, or Needs Attention using ordered CASE rules.",
        },
        {
          heading: "Guest Order Handling",
          detail:
            "22.76% of deduplicated rows lack a Customer ID. They remain inside overall sales and cancellation totals but are excluded from customer RFM and cohort retention tables so metrics stay honest.",
        },
      ],
    },
    codeSnippet: {
      title: "Self-Join Detecting Immediate Bulk Reversals",
      language: "sql",
      sourcePath: "retail-customer-winback-analytics/sql/01_sales_and_cancellations.sql",
      explanation:
        "Pairs sale invoices with matching cancellation credit notes on stock_code, customer_id, and negated quantity to measure exact minutes elapsed before reversal.",
      code: `SELECT
    s.stock_code,
    s.description AS product_name,
    s.invoice AS sale_invoice,
    c.invoice AS cancel_invoice,
    s.quantity,
    ROUND(s.revenue, 2) AS amount_gbp,
    CAST(ROUND(
        (julianday(c.invoice_date) - julianday(s.invoice_date)) * 24 * 60
    ) AS INTEGER) AS minutes_to_cancel
FROM transactions s
JOIN transactions c
  ON s.stock_code = c.stock_code
 AND s.customer_id = c.customer_id
 AND s.quantity = -c.quantity
WHERE s.invoice IN ('581483', '541431')
  AND c.invoice IN ('C581484', 'C541433')
ORDER BY amount_gbp DESC;`,
    },
    chart: {
      type: "retail-cancellations",
      title: "Headline vs. Adjusted Cancellation Rate (GBP)",
      subtitle:
        "Isolating 2 immediate bulk reversals (£245.7K) lowers the rate from 3.65% to 2.43% without erasing headline records.",
      sourceNote: "Source: UCI Online Retail II (sql/01_sales_and_cancellations.sql).",
    },
    limitations: [
      "Historical spend (£1.44M) is NOT recovered revenue or predicted future spend.",
      "Cancellation value is not proven lost revenue; credit notes can reflect re-orders, invoice fixes, or bulk adjustments.",
      "Dataset has transaction prices only (no cost, margin, or marketing spend), so ROI and profit cannot be estimated.",
      "Rows missing Customer ID (22.76% of deduplicated rows) are excluded from RFM and cohort retention.",
    ],
    recruiterTakeaways: [
      "Hands-on anomaly investigation (12- and 16-minute bulk reversals)",
      "Production-style SQLite pipeline with automated self-checks",
      "SQL NTILE(5) RFM + M0–M12 cohort retention + live Plotly app",
      "Disciplined commercial framing (never overstates recovered revenue)",
    ],
    suggestedQuestions: [
      "How did you identify at-risk customers?",
      "Why did the retail cancellation rate drop from 3.65% to 2.43%?",
      "What are the two reversed bulk orders?",
    ],
  },
  {
    slug: "ai-citizen-assistant",
    number: "04",
    domain: "Applied AI · Document Intelligence",
    title: "AI Citizen Assistant — Bilingual Scheme Finder & Document Intelligence",
    shortTitle: "AI Citizen Assistant",
    roleLabel: "Team Capstone · Document Intelligence Prototype",
    accent: "amber",
    tagline:
      "A free bilingual (English / हिन्दी) web assistant matching citizens to 35 HTTP-verified welfare schemes, extracting details from PDFs/scans with page citations, and answering with grounded fallback.",
    businessProblem:
      "Eligible citizens routinely miss scholarships, pensions, and welfare schemes because rules and checklists are buried inside dense, multi-page PDFs and fragmented portals.",
    keyFindingLabel: "Grounded Evaluation",
    keyFindingValue: "35 Verified Schemes",
    keyFindingDetail:
      "23/23 official .gov.in portal links HTTP 200, 27 passing pytest tests, and 40/40 live + verified-data chat grounding checks.",
    dataCheck:
      "Grounding check: 27/27 pytest tests pass, 23/23 official links return HTTP 200, and the 40-question evaluation scores 40/40 both with Gemini live and with the verified-data fallback.",
    stack: [
      "Python",
      "Flask",
      "Gemini Flash",
      "Gemini embeddings",
      "MiniLM + ChromaDB (local)",
      "BM25 + RRF",
      "PyMuPDF / OCR",
      "Playwright",
    ],
    dataset: {
      source: "35 HTTP-verified Central & Uttar Pradesh welfare schemes",
      size: "23 official .gov.in / portal links · 40-question evaluation suite",
      period: "Live prototype hosted on Render free tier",
      license: "MIT",
    },
    repoUrl: "https://github.com/ANUSHKA13102003/ai-citizen-assistant",
    liveUrl: "https://ai-citizen-assistant-7wzg.onrender.com",
    individualContributionNote:
      "Team capstone disclosure — built with teammates: this case study describes the team's delivered application end-to-end (rules engine, OCR document checker, grounded assistant, evaluation suite). The public repository does not itemise a per-member split of work, so no individual credit is claimed for parts built by teammates.",
    primaryScreenshot: {
      src: "/images/projects/citizen-landing.png",
      alt: "AI Citizen Assistant bilingual landing interface",
      caption: "Bilingual (English / हिन्दी) web interface built with Flask, Jinja2 i18n, and verified scheme rules.",
      label: "Live App Interface",
    },
    screenshots: [
      {
        src: "/images/projects/citizen-landing.png",
        alt: "AI Citizen Assistant landing screen",
        caption: "Citizen-first landing experience guiding users into the 2-minute scheme checker or document upload.",
        label: "Landing Page",
      },
      {
        src: "/images/projects/citizen-eligibility.png",
        alt: "AI Citizen Assistant scheme eligibility matching screen",
        caption: "Deterministic rules engine matching age, state, income, category & occupation across 35 verified schemes.",
        label: "Eligibility Check",
      },
      {
        src: "/images/projects/citizen-workspace.png",
        alt: "AI Citizen Assistant document checker workspace",
        caption: "PDF & OCR workspace extracting marks/income with page citations plus PII redaction before AI calls.",
        label: "Document Workspace",
      },
      {
        src: "/images/projects/citizen-evaluation.png",
        alt: "AI Citizen Assistant evaluation metrics screen",
        caption: "Measured quality suite: 27 passing tests, 23/23 HTTP-200 official links, 40/40 grounded Q&A checks.",
        label: "Evaluation Suite",
      },
    ],
    metrics: [
      {
        label: "Verified Schemes",
        value: "35",
        note: "Central & Uttar Pradesh welfare programs",
      },
      {
        label: "Official Links Live",
        value: "23 / 23",
        note: "Returned HTTP 200 in automated link check",
        tone: "positive",
      },
      {
        label: "Chat Eval Grounding",
        value: "40 / 40",
        note: "Both live Gemini & verified-data fallback modes",
        tone: "positive",
      },
      {
        label: "Peak Memory",
        value: "259.5 MB",
        note: "Fits within Render 512 MB free tier",
      },
    ],
    star: {
      situation:
        "Citizens applying for scholarships or pensions face fragmented `.gov.in` portals and lengthy English PDFs. Sending raw personal documents blindly to an LLM also introduces privacy and hallucination risks.",
      task:
        "Build a privacy-aware, bilingual assistant that checks scheme eligibility deterministically, parses uploaded PDFs/images with page citations, and keeps answering accurately even when an LLM API is unavailable.",
      action: [
        "Encoded 35 Central and Uttar Pradesh welfare schemes into a deterministic rules engine with a 'Check your answers' review step and direct verified `.gov.in` links.",
        "Built a PDF and phone-photo extraction pipeline using pypdf, pdfplumber, PyMuPDF, and pytesseract (English/Hindi) returning page citations and missing-document PDF checklists (reportlab).",
        "Added a PII redactor stripping 12-digit Aadhaar-like numbers, PAN, bank accounts, phones, and emails before any text reaches Gemini Flash.",
        "Chunked each extracted page with RecursiveCharacterTextSplitter (1,200-character chunks, 150-character overlap) and stored filename, page, OCR and table metadata alongside every chunk.",
        "Hosted demo (Render): EMBEDDINGS_BACKEND=gemini, so chunks are embedded with Gemini embeddings and searched alongside BM25 keyword ranking, falling back to BM25 alone if embeddings are unavailable.",
        "Local research setup: all-MiniLM-L6-v2 embeddings in a per-session in-memory ChromaDB collection (cosine space); both modes fuse vector and BM25 hits with Reciprocal Rank Fusion.",
        "Added automatic failover to a deterministic verified-data explainer so visitors never hit quota or API-key errors.",
        "Verified reliability with 27 pytest tests (unit, auto-fill, chaos resilience, Playwright E2E) and a 40-question grounding evaluation suite.",
      ],
      result: [
        "27/27 automated tests passed across unit, OCR auto-fill, failover resilience, and Playwright end-to-end checks.",
        "23/23 official scheme and portal links verified HTTP 200.",
        "40/40 live Gemini evaluation + 40/40 verified-data fallback evaluation achieved 100% grounding (eval/results.json).",
        "Deployed cleanly at 259.5 MB peak RSS on Render's free tier.",
      ],
      businessImplication: [
        "Pairing deterministic rules with LLM explanation prevents hallucinated eligibility verdicts — critical in public-interest and compliance domains.",
        "PII redaction and ephemeral session memory reduce privacy exposure compared to storing uploaded identity documents persistently.",
        "Graceful fallback ensures reliable user experience even under free-tier rate limits or network outages.",
      ],
    },
    architectureSteps: [
      {
        step: "01",
        label: "Citizen Browser",
        detail: "EN / हिन्दी / Hinglish queries, profile form, or PDF/photo upload.",
      },
      {
        step: "02",
        label: "Rules & OCR Layer",
        detail: "35-scheme deterministic engine + PyMuPDF / pdfplumber / Tesseract extraction.",
      },
      {
        step: "03",
        label: "PII Redaction",
        detail: "Masks Aadhaar-like IDs, PAN, bank numbers, emails & phones in session memory.",
      },
      {
        step: "04",
        label: "Hybrid Retrieval",
        detail: "BM25 + vector search fused with RRF (Gemini embeddings hosted; MiniLM + ChromaDB locally); results carry filename and page citations.",
      },
      {
        step: "05",
        label: "Failover Response",
        detail: "Gemini Flash contextual synthesis with automatic verified-data fallback.",
      },
    ],
    technicalDeepDive: {
      title: "RAG, explained: chunking, embeddings & hybrid retrieval",
      points: [
        {
          heading: "1 · Extraction, redaction, chunking",
          detail:
            "Uploaded PDFs and photos are read page by page (PyMuPDF, pdfplumber, Tesseract) and PII is redacted. Each page is split with RecursiveCharacterTextSplitter into overlapping 1,200-character chunks (150-character overlap) so a sentence is never cut off between chunks.",
        },
        {
          heading: "2 · Embeddings: hosted vs local setup",
          detail:
            "The hosted Render demo runs with EMBEDDINGS_BACKEND=gemini: chunks are embedded with Gemini embeddings and searched with BM25, falling back to BM25 alone if embeddings are unavailable. The local dev/research setup embeds chunks with all-MiniLM-L6-v2 into a per-session in-memory ChromaDB collection (cosine space) — nothing on disk, deleted when the session ends or the user clicks 'Clear my data'.",
        },
        {
          heading: "3 · Metadata keeps answers traceable",
          detail:
            "Each chunk carries filename, page, OCR flag, table flag and chunk_index. Retrieved answers cite the file and page they came from, so an auto-filled mark or income figure points back to the exact source page instead of being an unverified claim.",
        },
        {
          heading: "4 · Hybrid retrieval & grounded generation",
          detail:
            "Queries run against both BM25 keyword search and the active vector index (Gemini embeddings hosted, MiniLM + ChromaDB locally); Reciprocal Rank Fusion merges the two rankings (with an optional cross-encoder rerank) before Gemini Flash drafts the answer. If embeddings or Gemini are unavailable, BM25 and a deterministic verified-data engine still answer from the 35 scheme records.",
        },
      ],
    },
    limitations: [
      "Prototype only — no official government integration, API endorsement, or legal eligibility guarantee.",
      "Currently covers 35 Central and Uttar Pradesh schemes; other states remain on the roadmap.",
      "Live Render free-tier demo may take ~30–60 seconds to wake after inactivity.",
      "Team capstone: the public repository documents the shared application, not an itemised per-member contribution split.",
    ],
    recruiterTakeaways: [
      "Practical applied AI focused on verification, grounding & PII safety",
      "Document ingestion & OCR with page-level traceability",
      "Resilient architecture with automated pytest + Playwright E2E CI",
      "Honest documentation of limitations and architecture trade-offs",
    ],
    suggestedQuestions: [
      "How does your AI Citizen Assistant work?",
      "How do you handle privacy and hallucinations in AI projects?",
      "Is AI Citizen Assistant deployed live?",
    ],
  },
];

export const HOSPITAL_CASE_STUDY: CaseStudy = {
  slug: "hospital-readmission-risk",
  number: "05",
  domain: "Healthcare Analytics · Predictive Modeling",
  title: "Hospital Readmission Risk Analytics (UCI Diabetes)",
  shortTitle: "Readmission Risk",
  roleLabel: "Additional Technical Project · Individual End-to-End",
  accent: "teal",
  tagline:
    "Ranking 99,343 discharged diabetic inpatient stays for nurse calling priority — comparing Logistic Regression vs. HistGradientBoosting with zero patient leakage and FastAPI serving.",
  businessProblem:
    "Hospital care-management teams have limited follow-up calling capacity, yet roughly 1 in 9 diabetic inpatient discharges returns within 30 days. Calling everyone is impractical; calling randomly wastes capacity.",
  keyFindingLabel: "Recall @ Top 20% Capacity",
  keyFindingValue: "37.9% (1.89x lift)",
  keyFindingDetail:
    "HistGradientBoosting reached 0.6644 ROC-AUC on untouched patient-grouped test data. Educational prototype — NOT clinically validated.",
  dataCheck:
    "Leakage check: GroupShuffleSplit by patient_nbr gives zero patient overlap across the 63,807 / 15,734 / 19,802 splits, after excluding 2,423 death or hospice discharges.",
  stack: [
    "DuckDB",
    "SQL",
    "Python",
    "Pandas",
    "NumPy",
    "scikit-learn",
    "FastAPI",
    "Chart.js",
  ],
  dataset: {
    source: "UCI Machine Learning Repository — Diabetes 130-US Hospitals (1999–2008)",
    size: "101,766 raw → 99,343 eligible encounters · 69,990 patients",
    period: "1999–2008 (US inpatient stays)",
    license: "CC BY 4.0",
  },
  repoUrl: "https://github.com/ANUSHKA13102003/hospital-readmission-risk-analytics",
  liveUrl: "https://readmission-risk-analytics.onrender.com",
  primaryScreenshot: {
    src: "/images/projects/hospital-demo.gif",
    alt: "Hospital Readmission Risk Analytics interactive FastAPI and Chart.js dashboard demo",
    caption: "Live 7-section dashboard powered by FastAPI, Pydantic, Uvicorn & Chart.js (Render free tier).",
    label: "Live App Demo",
  },
  screenshots: [
    {
      src: "/images/projects/hospital-demo.gif",
      alt: "Interactive Hospital Readmission Risk Analytics dashboard walkthrough",
      caption: "Interactive capacity sliders, subgroup performance checks, and scenario-based break-even calculator.",
      label: "Dashboard Demo",
    },
  ],
  metrics: [
    {
      label: "Raw → Eligible Stays",
      value: "101,766 → 99,343",
      note: "Excluded 2,423 death/hospice discharges (2.38%)",
    },
    {
      label: "30-Day Readmissions",
      value: "11,314",
      note: "11.39% baseline rate across eligible cohort",
    },
    {
      label: "ROC-AUC (Test Set)",
      value: "0.6644",
      note: "HistGradientBoosting vs. 0.6583 Logistic Regression",
      tone: "accent",
    },
    {
      label: "Top-20% Risk Capture",
      value: "37.9%",
      note: "Captures 839 of 2,216 test readmissions (1.89x lift)",
      tone: "positive",
    },
  ],
  star: {
    situation:
      "Roughly 1 in 9 discharged diabetic inpatient stays returns within 30 days. Random outreach spreads scarce nurse call capacity thinly without prioritizing high-risk patients.",
    task:
      "Identify discharge-time risk drivers in SQL, build a leakage-free ranking model, quantify calling-capacity trade-offs (Top 10%–40%), and expose results in an interactive dashboard.",
    action: [
      "Validated cohort funnel in DuckDB SQL (`analysis.sql`) excluding death/hospice dispositions (ids 11, 13, 14, 19, 20, 21).",
      "Used 3-way `GroupShuffleSplit` by `patient_nbr` across Train (63,807), Validation (15,734), and untouched Test (19,802) with zero patient overlap.",
      "Pre-committed a validation selection rule: ship `HistGradientBoostingClassifier` only if PR-AUC beat `LogisticRegression` by ≥ +0.01 (it beat by +0.0126: 0.2242 vs. 0.2116).",
      "Built a FastAPI + Pydantic + Uvicorn backend serving `/api/summary`, `/api/metrics`, `/api/predict`, and `/api/financial-impact` to a responsive Chart.js UI.",
    ],
    result: [
      "Strongest SQL risk signal: 4+ prior inpatient stays return 31.36% vs. 8.59% with 0 prior stays (3.65x relative risk).",
      "On untouched test data (n = 19,802), HistGradientBoosting achieved 0.6644 ROC-AUC, 0.2183 PR-AUC, and 0.0950 Brier score.",
      "Calling just the Top 20% highest-risk patients (3,960 calls) captures 37.9% of actual 30-day readmissions (1.89x lift vs. random).",
      "Under default illustrative assumptions ($15K readmission / $225 call / 12% preventability), break-even preventability is 8.8%.",
    ],
    businessImplication: [
      "Risk-ranked outreach concentrates care-management time on higher-yield segments instead of calling uniformly.",
      "Financial savings are strictly scenario-based estimates driven by adjustable assumptions — never proven hospital ROI.",
    ],
  },
  technicalDeepDive: {
    title: "Leakage Prevention & Capacity Trade-Offs",
    points: [
      {
        heading: "Zero Patient Overlap",
        detail:
          "Standard random train/test splits leak repeat patients across both sets and artificially inflate AUC. Grouping by patient_nbr ensures every held-out test patient is completely unseen.",
      },
      {
        heading: "Modest Clinical Discriminative Power",
        detail:
          "An ROC-AUC of 0.6644 reflects realistic limits of structured administrative data (1999–2008) without lab notes or vitals. Subgroup AUC spans 0.6247 (80+) to 0.7689 (Under 40), underscoring why clinical fairness auditing is required.",
      },
    ],
  },
  chart: {
    type: "hospital-capacity",
    title: "30-Day Readmissions Captured by Calling Capacity (Test Set)",
    subtitle: "Held-out evaluation (n = 19,802 stays, 11.19% test baseline rate) comparing prioritized recall vs. random calling.",
    sourceNote: "Source: hospital-readmission-risk-analytics README (UCI Diabetes 130-US Hospitals). Not clinically validated.",
  },
  limitations: [
    "Educational portfolio project only — NOT clinically validated and NOT approved for clinical use.",
    "Historical US dataset (1999–2008): clinical workflows and ICD-9 coding have changed significantly.",
    "Diabetic inpatient stays only; results do not generalize automatically to other patient groups.",
    "Observational data cannot prove intervention effectiveness; financial numbers rely on adjustable assumptions.",
  ],
  recruiterTakeaways: [
    "End-to-end DuckDB SQL → scikit-learn → FastAPI → Chart.js workflow",
    "Strict leakage prevention with GroupShuffleSplit by patient_nbr",
    "Transparent model selection rules and clinical limitation disclaimers",
  ],
  suggestedQuestions: [
    "Walk me through the Hospital Readmission Risk project.",
    "What model limitations did you report in healthcare analytics?",
  ],
};

export const ALL_CASE_STUDIES: CaseStudy[] = [
  ...FEATURED_CASE_STUDIES,
  HOSPITAL_CASE_STUDY,
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    slug: "hospital-readmission-risk",
    title: "Hospital Readmission Risk Analytics",
    domain: "Healthcare · Predictive Analytics",
    summary:
      "End-to-end DuckDB SQL, scikit-learn (GroupShuffleSplit), FastAPI & Chart.js dashboard ranking 99,343 diabetic discharges for nurse calling capacity. Explicitly marked not clinically validated.",
    metrics: ["101,766 raw → 99,343 eligible", "0.6644 ROC-AUC", "37.9% Recall@20%"],
    stack: ["DuckDB", "SQL", "scikit-learn", "FastAPI", "Chart.js"],
    repoUrl: "https://github.com/ANUSHKA13102003/hospital-readmission-risk-analytics",
    liveUrl: "https://readmission-risk-analytics.onrender.com",
    screenshot: "/images/projects/hospital-demo.gif",
    screenshotAlt: "Hospital Readmission Risk Analytics dashboard demo",
    note: "Educational prototype · Not clinically validated",
    accent: "teal",
  },
  {
    title: "Showwork — Governed Semantic-Layer Copilot",
    domain: "Analytics Engineering · AI Evaluation",
    summary:
      "Plain-English analytics over 1.02M clean Online Retail II rows where code compiles governed YAML metrics to read-only DuckDB SQL and attaches a 'Show work' audit panel to every number.",
    metrics: ["100% held-out accuracy (14/14)", "0% plain-LLM baseline", "6/6 refusal checks"],
    stack: ["DuckDB", "Python", "FastAPI", "Gemini", "CI"],
    repoUrl: "https://github.com/ANUSHKA13102003/showwork",
    liveUrl: "https://anushka13102003.github.io/showwork/",
    screenshot: "/images/projects/showwork-social.png",
    screenshotAlt: "Showwork semantic-layer analytics copilot preview",
    accent: "cobalt",
  },
  {
    title: "Shopper Journey Analytics",
    domain: "Product & Growth Analytics",
    summary:
      "Out-of-core DuckDB funnel over 109.95M storefront events plus censored-window D7/D14/D28 retention and a Criteo randomized ad uplift evaluation (13.98M users) with BH-adjusted p-values.",
    metrics: ["89.96% view→cart drop-off", "49.74% D28 return", "13.5x top-segment lift"],
    stack: ["DuckDB", "SQL", "SciPy", "Streamlit"],
    repoUrl: "https://github.com/ANUSHKA13102003/shopper-journey-analytics",
    liveUrl: "https://anushka13102003.github.io/shopper-journey-analytics/",
    screenshot: "/images/projects/shopper-funnel.png",
    screenshotAlt: "Shopper Journey Analytics storefront funnel chart",
    accent: "coral",
  },
];

export const COMPANION_LINKS = [
  {
    title: "SQL 50 (LeetCode)",
    description: "Daily SQL practice solutions covering joins, window functions, CTEs & aggregation.",
    href: "https://github.com/ANUSHKA13102003/sql-50-leetcode",
  },
  {
    title: "Retail Sales Excel Dashboard",
    description: "Interactive Excel workbook with Pivot Tables, Slicers, and commercial KPI visuals.",
    href: "https://github.com/ANUSHKA13102003/retail-sales-analytics-excel",
  },
  {
    title: "StopScroll (Academic Android)",
    description: "Java + Android Accessibility API prototype limiting Reels & Shorts scrolling.",
    href: "https://github.com/ANUSHKA13102003/StopScroll-project",
  },
];
