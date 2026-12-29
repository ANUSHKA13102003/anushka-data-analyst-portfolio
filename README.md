# Anushka — Data Analytics Portfolio

> *"I check the number before you trust it."*

An editorial, recruiter-focused Data Analytics portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Recharts** — showcasing verified SQL, Python, Power BI, DAX, and applied AI document-intelligence case studies sourced directly from Anushka's public GitHub repositories and resume.
🌐 [View my portfolio](https://anushka-data-analyst-portfolio.vercel.app/)
---

## Featured Case Studies

| # | Project | Domain | Key Verified Finding | Repository |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Finance360** | Financial Analytics | FY25 OCF fell −23.16% despite +1.98% revenue growth; fixed a **360.56% → 1.98%** DAX filter-context error across SQL = Python = DAX | [GitHub](https://github.com/ANUSHKA13102003/hul-financial-performance-working-capital-analytics) |
| **02** | **E-Commerce Revenue & Retention** | E-Commerce Analytics | **99,441** Olist orders; late orders average **2.57★ vs 4.29★** on-time (`p < 0.0001`); pre-aggregated to prevent join fan-out; AL/MA/PI flagged | [GitHub](https://github.com/ANUSHKA13102003/ecommerce-revenue-retention-intelligence) |
| **03** | **Retail Customer Win-Back** | Retail & Retention | **831** At-Risk customers (£1.44M historical spend); isolated 2 reversed bulk orders lowering cancellations **3.65% → 2.43%**; 80 SKUs shortlisted | [GitHub](https://github.com/ANUSHKA13102003/retail-customer-winback-analytics) |
| **04** | **AI Citizen Assistant** *(team capstone)* | Applied AI / RAG | Live bilingual (EN/HI) Flask app with **35 HTTP-verified schemes**, chunked RAG retrieval (Gemini embeddings hosted; MiniLM + ChromaDB local; BM25 + RRF), OCR + PII redaction, Gemini fallback, 27/27 pytest checks | [GitHub](https://github.com/ANUSHKA13102003/ai-citizen-assistant) |
| **05** | **Hospital Readmission Risk** *(Additional)* | Healthcare Analytics | **101,766 raw → 99,343 eligible** stays, **0.6644 ROC-AUC**, **37.9% Recall@20%**. Explicitly labelled *not clinically validated*. | [GitHub](https://github.com/ANUSHKA13102003/hospital-readmission-risk-analytics) |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 3 (dark midnight-navy theme `#050816` with blue/purple gradient accents, glass cards and animated background)
- **Typography:** Space Grotesk, DM Sans (`next/font/google`)
- **Motion & UI:** Framer Motion (`reducedMotion="user"`), Lucide icons
- **Charts:** Recharts (real verified data points only)
- **Assistant:** `Ask Anushka` calls a serverless route (`/api/chat`) that talks to an LLM (Gemini or OpenAI) grounded in the verified portfolio data, with automatic fallback to the built-in deterministic knowledge base when no API key is configured

### Chatbot environment variables

Add one of these to `.env.local` (or the Vercel project settings):

```bash
GEMINI_API_KEY=your_gemini_key   # recommended (Google AI Studio)
# or
OPENAI_API_KEY=your_openai_key
# optional model override
LLM_MODEL=
```

Without a key the `/api/chat` route returns 503 and the client falls back to the local knowledge base seamlessly.

Gemini calls use the Interactions API (`POST https://generativelanguage.googleapis.com/v1beta/interactions`, default model `gemini-4-hydrogen`, overridable with `LLM_MODEL`). The API key stays server-side only.

---

## Project Structure

```text
anushka-data-portfolio/
├── public/
│   ├── images/
│   │   ├── anushka-portrait.jpg        # Actual uploaded portrait
│   │   └── projects/                   # Real screenshots downloaded from GitHub repos
│   └── resume/
│       └── Anushka_Data_Analyst_Resume.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Fonts, SEO metadata, Ask Anushka mount
│   │   ├── page.tsx                    # Editorial homepage
│   │   ├── projects/[slug]/page.tsx    # Full STAR case-study pages
│   │   ├── opengraph-image.tsx         # Dynamic editorial social preview
│   │   ├── icon.svg                    # Brand favicon
│   │   ├── sitemap.ts                  # XML sitemap
│   │   ├── robots.ts                   # Crawler directives
│   │   ├── not-found.tsx               # Custom 404 page
│   │   └── globals.css                 # Theme grids & accessible focus rings
│   ├── components/
│   │   ├── Header.tsx                  # Sticky nav + mobile drawer
│   │   ├── Footer.tsx                  # Editorial footer + back-to-top
│   │   ├── HeroSection.tsx             # Two-column editorial hero
│   │   ├── ProofMetricsBand.tsx        # Three verified evidence metrics
│   │   ├── FeaturedProjectsSection.tsx # Asymmetric project showcases
│   │   ├── EditorialSections.tsx       # About, Approach, Skills, Additional, Experience
│   │   ├── ContactSection.tsx          # Email copy, mailto, socials, resume download
│   │   ├── AskAnushka.tsx              # Client-side deterministic assistant drawer
│   │   ├── ProjectCharts.tsx           # Verified Recharts visualizations
│   │   ├── ScreenshotGallery.tsx       # Zoomable gallery & lightbox modal
│   │   └── MotionWrapper.tsx           # Reduced-motion-safe reveal primitives
│   ├── data/
│   │   ├── profile.ts                  # Bio, metrics, skills, education, experience
│   │   ├── projects.ts                 # Typed case studies & companion repos
│   │   └── knowledgeBase.ts            # Ask Anushka deterministic retrieval base
│   ├── lib/
│   │   └── accent.ts                   # Domain accent token map
│   └── types/
│       └── portfolio.ts                # TypeScript interfaces
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

---

## Free Deployment (Vercel Hobby)

1. Push this repository to the existing GitHub repo `https://github.com/ANUSHKA13102003/ANUSHKA-data-portfolio`.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the default **Next.js** framework preset — **no environment variables or paid APIs are required**.
4. Click **Deploy**.
5. After deployment, update `siteUrl` in `src/data/profile.ts` to match your live Vercel domain so canonical URLs, `sitemap.xml`, and `robots.txt` point to the exact production URL.

---

## Contact

- **Email:** [its.anushka869@gmail.com](mailto:its.anushka869@gmail.com)
- **LinkedIn:** [linkedin.com/in/anushka-data-analyst](https://www.linkedin.com/in/anushka-data-analyst/)
- **GitHub:** [github.com/ANUSHKA13102003](https://github.com/ANUSHKA13102003)
- **LeetCode:** [leetcode.com/u/optimizer86](https://leetcode.com/u/optimizer86/)
