export type CaseStudyCategory = "work" | "data-ai" | "cloud-product";

export interface MetricItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  details: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  highlights: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  role: string;
  period: string;
  category: CaseStudyCategory;
  categoryLabel: string;
  status?: string;
  highlight: string;
  problem: string;
  user: string;
  workflow: string;
  proof: string;
  techStack: string[];
  codeTitle: string;
  codeSnippet: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Pavan Kumar Salkineni",
    location: "Delray Beach, FL",
    email: "psalkineni@gmail.com",
    phone: "561-528-0299",
    github: "https://github.com/psalkineni-553",
    githubHandle: "psalkineni-553",
    linkedin: "https://linkedin.com/in/pavan-salkineni-2b4481227",
    availability: "M.S. ITM (Data Analytics) · FAU · Dec 2026",
  },
  hero: {
    badges: [
      "Analytics & Data Engineering",
      "dbt & BigQuery / Postgres",
      "AI & LLM Data Systems",
      "Cloud & Container Infra",
    ],
    headlineLead: "Pavan Kumar Salkineni",
    headlineAccent: "Data pipelines, AI systems & reliable infrastructure.",
    description:
      "Analytics and Data Engineer with a full-stack foundation (Node.js, Python, PostgreSQL, React). I architect idempotent ETL/ELT pipelines, statistical data-quality engines, schema-validated AI workflows, and containerized cloud platforms built for real operational load.",
  },
  metrics: [
    {
      value: 9.5,
      suffix: "M+",
      label: "Anomalous Views Quarantined",
      detail: "Good Friday/Easter YouTube spike caught before executive Power BI dashboards",
    },
    {
      value: 435,
      suffix: "+",
      label: "Automated Tests Passing",
      detail: "Pytest, dbt quality checks, Node/Postgres 16 integration & Swift tests",
    },
    {
      value: 60,
      prefix: "<",
      suffix: "s",
      label: "Isolated Container Spin-Up",
      detail: "Automated Docker + Traefik workspace provisioning on xCommand Cloud",
    },
    {
      value: 96,
      suffix: "%",
      label: "Audio Claim Agreement",
      detail: "AudD + FFmpeg music-claim prototype validated against monthly claims data",
    },
  ] as MetricItem[],
  skills: [
    {
      category: "Data Engineering & ETL",
      items: [
        "dbt Core",
        "BigQuery",
        "Apache Airflow",
        "DuckDB",
        "Snowflake",
        "ETL/ELT Pipelines",
        "Zod",
        "Pino",
        "Autosys",
        "Data Quality Testing",
      ],
    },
    {
      category: "Databases & Modeling",
      items: [
        "PostgreSQL",
        "Oracle SQL / PL-SQL",
        "MySQL",
        "MongoDB",
        "SQLite",
        "Cloudflare D1",
        "Firestore",
        "SQLAlchemy 2.0",
        "Drizzle ORM",
        "Alembic",
      ],
    },
    {
      category: "AI, LLM & ML Systems",
      items: [
        "OpenAI API",
        "Google Gemini",
        "Claude API",
        "Structured JSON Outputs",
        "LLM Evaluation",
        "AI Cost Controls",
        "OCR Extraction",
        "Scikit-learn",
        "Pandas / NumPy",
        "TensorFlow / LSTM",
      ],
    },
    {
      category: "Backend, Web & Mobile",
      items: [
        "Python",
        "TypeScript",
        "SQL",
        "Node.js / Express",
        "FastAPI",
        "Django / DRF",
        "Pydantic",
        "React / Next.js",
        "Tailwind CSS",
        "Streamlit",
        "Swift / SwiftUI",
        "Cloudflare Workers",
      ],
    },
    {
      category: "Cloud, DevOps & Observability",
      items: [
        "GCP (BigQuery, Cloud Run, Cloud Scheduler, Cloud Logging)",
        "AWS (EC2, S3, RDS, Lambda)",
        "Docker & Compose",
        "Kubernetes / Rancher",
        "Traefik",
        "Prometheus & Grafana",
        "GitHub Actions",
        "UNIX / Red Hat Linux",
      ],
    },
    {
      category: "BI & Analytics",
      items: [
        "Power BI",
        "Power Query",
        "Tableau",
        "RapidMiner",
        "Microsoft Excel (PivotTables, Regression)",
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      company: "Trenith",
      role: "Analytics Engineer (Freelance)",
      period: "Aug 2026 – Present",
      details: [
        "Designed scalable PostgreSQL schemas, zero-downtime .sql migrations, and optimized queries powering internal React/Tailwind KPI dashboards (onboarding, SLA tracking, HR/recruiting).",
        "Built Node.js/Express ingestion pipelines (including Google Business Profile API) and automated downloadable 'Client Report Bundles' delivered to client portals.",
        "Engineered Automated Payment Deadline Reminder Pipeline (PR #72): PostgreSQL migration 0040 with composite UNIQUE/CHECK constraints, claim-before-send state machine (INSERT ... ON CONFLICT DO UPDATE), Resend API Idempotency-Key, Cloud Run Bearer auth (timingSafeEqualString), and PostgreSQL 16 integration tests.",
        "Building Automated Analytics Aggregator (Cloud Scheduler, TypeScript/Zod, idempotent Postgres UPSERTs, Pino → GCP Cloud Logging) and migrating analytics workflows toward dbt Core, Airflow/Prefect/Dagster, and Snowflake/BigQuery.",
      ],
    },
    {
      company: "Jesus Film Project (Cru)",
      role: "Data Engineering Intern",
      period: "May 2026 – Jul 2026",
      details: [
        "Built an Automated Data Anomaly Detection Engine in dbt and BigQuery using a Two-Pass Z-score (3σ) filter over a clean historical baseline, intercepting a 9.5M-view Good Friday/Easter spike before it polluted executive Power BI dashboards.",
        "Built a human-in-the-loop Google Sheets Analyst Override Workflow (SAFE_CAST-protected dbt staging), modeled quarantine flags into the Miscellaneous Dimension (misc_key hash), implemented dbt not_null/unique/freshness checks, and scheduled nightly Python Slack alerts.",
        "Built and deployed a Streamlit Cloud Music/Audio Claim Detection prototype (AudD API, yt-dlp, FFmpeg), achieving ~96% agreement on April testable claims and ~81% on May claims.",
      ],
    },
    {
      company: "Outamation",
      role: "Data Extraction Externship",
      period: "Dec 2025 – Feb 2026",
      details: [
        "Built hybrid OCR + regex + LLM document intelligence pipelines converting unstructured PDFs, scans, and invoices into structured JSON and CSV/Excel datasets.",
        "Implemented Python normalization and QA checks: ISO date formatting, currency parsing, OCR noise cleanup, entity resolution, duplicate flags, and cross-field rules (due_date >= invoice_date).",
      ],
    },
    {
      company: "Tata Consultancy Services (TCS)",
      role: "Assistant System Engineer · Client: State Bank of India (SBI)",
      period: "Jan 2024 – Dec 2024",
      details: [
        "Monitored production core banking systems (TCS BaNCS) for SBI, performing P1/P2 incident triage, SOP documentation, cross-team escalation, and zero-loss shift handovers.",
        "Used Oracle SQL/PL-SQL for data validation and troubleshooting, Red Hat UNIX/Linux shell scripting for log checks, and Autosys for batch job monitoring, supporting permanent automation fixes.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "M.S. in Information Technology Management (Concentration: Data Analytics)",
      school: "Florida Atlantic University",
      period: "Expected December 2026",
      highlights: [
        "Graduate coursework across Database Systems (Oracle/MySQL, B+ trees, DBMS_XPLAN, 1NF–BCNF), Cloud Security (Kubernetes/Rancher, Sealed Secrets, LDAP), Cloud Computing (GCP/AWS/Azure/Firebase), Data Science (PCA, Ridge/Logistic, EOF/SVD + ARMA), NLP, IoT (LSTM/MQTT), Data Mining, and Software Engineering.",
      ],
    },
    {
      degree: "B.S. in Computer Science",
      school: "Marri Laxman Reddy Institute of Technology — Telangana, India",
      period: "Completed",
      highlights: [
        "Core computer science foundation in algorithms, databases, software engineering, and machine learning.",
      ],
    },
  ] as EducationItem[],
  caseStudies: [
    {
      id: "trenith-pipelines",
      title: "Idempotent Payment Reminder & Operational ETL Pipelines",
      role: "Analytics Engineer (Freelance) @ Trenith",
      period: "Aug 2026 – Present",
      category: "work",
      categoryLabel: "Work Experience",
      highlight: "0 duplicate emails on reruns · PostgreSQL 16 integration tests",
      problem:
        "Client payment deadlines were tracked manually and external API pulls (Google Business Profile, CRM tables) risked schema drift, timezone bugs, and duplicate records whenever scheduled jobs retried mid-run.",
      user:
        "Internal operations staff, finance teams, and external clients relying on timely payment reminders, real-time KPI dashboards, and automated Client Report Bundles.",
      workflow:
        "Designed an idempotent claim-before-send pipeline (PR #72, submitted for code review) backed by PostgreSQL migration 0040 (composite UNIQUE and CHECK constraints) and a scheduled Express/TypeScript endpoint secured with constant-time Bearer token validation. In parallel, built Zod-validated ETL ingestion with idempotent Postgres UPSERTs, Pino → GCP Cloud Logging, and an ongoing migration toward dbt Core + cloud warehousing.",
      proof:
        "Claim-before-send SQL (INSERT ... ON CONFLICT DO UPDATE WHERE status = 'failed' RETURNING id) plus deterministic Resend Idempotency-Keys guarantee zero duplicate sends under concurrent or repeated runs. Verified with integration tests against a real PostgreSQL 16 instance covering date windows (7/3/0 days), paid exclusions, retries, and client data isolation.",
      techStack: [
        "TypeScript",
        "Node.js / Express",
        "PostgreSQL 16",
        "SQL Migrations",
        "Zod",
        "Resend API",
        "GCP Cloud Run & Scheduler",
        "Pino",
        "dbt Core (in progress)",
      ],
      codeTitle: "0040_payment_deadline_reminders.sql · Claim-Before-Send",
      codeSnippet: `-- Atomic claim-before-send prevents duplicate emails on concurrent/retry runs
INSERT INTO payment_deadline_reminders (
  obligation_id, client_id, due_date, reminder_stage, status
)
VALUES ($1, $2, $3, $4, 'sending')
ON CONFLICT (obligation_id, due_date, reminder_stage)
DO UPDATE SET
  status = 'sending',
  attempt_count = payment_deadline_reminders.attempt_count + 1,
  error_message = NULL
WHERE payment_deadline_reminders.status = 'failed'
RETURNING id;`,
    },
    {
      id: "jfp-anomaly-audio",
      title: "Automated Data Anomaly Detection & Audio Claim Engine",
      role: "Data Engineering Intern @ Jesus Film Project (Cru)",
      period: "May 2026 – Jul 2026",
      category: "work",
      categoryLabel: "Work Experience",
      highlight: "9.5M-view spike quarantined · ~96% audio claim agreement",
      problem:
        "YouTube API view-count spikes polluted rolling baselines and distorted executive Power BI dashboards, while manual review of 'No Code M' music-licensing claims lacked automated audio screening.",
      user:
        "Data insights analysts and executive leadership consuming Power BI dashboards, plus content-claims reviewers triaging YouTube licensing claims.",
      workflow:
        "Workstream 1: Engineered a Two-Pass Z-score (3σ) outlier detector in dbt and BigQuery over a clean historical baseline, paired with a SAFE_CAST-protected Google Sheets Analyst Override Workflow, Miscellaneous Dimension (misc_key hash) modeling for Power BI filtering, dbt not_null/unique/freshness checks, and nightly Python Slack alerts. Workstream 2: Built a Streamlit Cloud prototype using yt-dlp, FFmpeg, and the AudD API to sample and classify music claims.",
      proof:
        "Successfully intercepted and quarantined a 9.5-million-view Good Friday/Easter data spike before it reached executive dashboards without skewing surrounding baseline trends. Validated the Streamlit audio-claim detector against monthly SONG_UGC claims data, reaching ~96% agreement on April testable rows and ~81% on May rows.",
      techStack: [
        "dbt",
        "BigQuery",
        "SQL",
        "Python",
        "Google Sheets External Table",
        "Slack Webhooks",
        "Power BI",
        "Streamlit Cloud",
        "AudD API",
        "yt-dlp / FFmpeg",
      ],
      codeTitle: "stg_oracle.sql · Two-Pass Z-Score (3σ) Filter",
      codeSnippet: `-- Two-Pass Z-Score eliminates "baseline pollution" from extreme spikes
WITH clean_baseline AS (
  SELECT
    avg(daily_views)    AS mu,
    stddev(daily_views) AS sigma
  FROM \`analytics.raw_youtube_stats\`
  WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 60 DAY)
    AND is_initial_outlier = FALSE
)
SELECT
  r.*,
  SAFE_DIVIDE(ABS(r.daily_views - b.mu), NULLIF(b.sigma, 0)) AS z_score,
  CASE
    WHEN o.override_action = 'RELEASE' THEN FALSE
    WHEN SAFE_DIVIDE(ABS(r.daily_views - b.mu), NULLIF(b.sigma, 0)) > 3 THEN TRUE
    ELSE FALSE
  END AS is_quarantined
FROM \`analytics.raw_youtube_stats\` r
CROSS JOIN clean_baseline b
LEFT JOIN \`analytics.stg_sheets_overrides\` o USING (video_id, event_date);`,
    },
    {
      id: "retail-elt-platform",
      title: "Retail Revenue & Fulfillment ELT Data Platform",
      role: "Data / Analytics Engineer · Personal Project",
      period: "2026",
      category: "data-ai",
      categoryLabel: "Data & AI Systems",
      status: "Local pipeline verified · Snowflake loader implemented",
      highlight: "3,100 orders modeled · 20 dbt checks + 11 Python tests",
      problem:
        "Raw retail order, payment, and refund feeds frequently contain duplicate events, late-arriving corrections, and malformed rows that silently break revenue reconciliation in reporting marts.",
      user:
        "Finance and business analytics stakeholders needing reconciled daily revenue and fulfillment marts with auditable rerun consistency.",
      workflow:
        "Built a complete local ELT platform orchestrated by an Apache Airflow DAG covering extraction, DuckDB loading with incremental upserts and invalid-record quarantine, dbt Core transformations into order facts, customer dimensions, and daily reporting marts, plus automated KPI exports and a Snowflake loader ready for cloud execution.",
      proof:
        "Processed 3,100 synthetic retail orders through transactional failure recovery and late-arriving correction logic. Validated end-to-end accuracy with 11 Python tests (pytest) and 20 dbt data-quality checks covering payment/refund reconciliation and idempotent rerun consistency.",
      techStack: [
        "Python",
        "SQL",
        "dbt Core",
        "DuckDB",
        "Apache Airflow",
        "Snowflake Loader",
        "pytest",
      ],
      codeTitle: "airflow_retail_elt_dag.py · End-to-End Orchestration",
      codeSnippet: `# Airflow DAG: extract -> incremental load & quarantine -> dbt -> KPI export
with DAG("retail_revenue_elt", schedule="@daily", catchup=False) as dag:
    extract = PythonOperator(task_id="extract_retail_feeds", python_callable=extract_feeds)
    load    = PythonOperator(task_id="upsert_and_quarantine", python_callable=load_duckdb_incremental)
    dbt_run = BashOperator(task_id="dbt_build_marts", bash_command="dbt build --select +mart_daily_revenue")
    reconcile = PythonOperator(task_id="reconcile_payments_refunds", python_callable=export_kpis)

    extract >> load >> dbt_run >> reconcile`,
    },
    {
      id: "stride-ai-trainer",
      title: "Stride — AI Personal Trainer (Web + Native iOS/iPadOS)",
      role: "Solo Founder & AI Systems Engineer · Active V1 Pilot",
      period: "2026 · Ongoing",
      category: "data-ai",
      categoryLabel: "Data & AI Systems",
      status: "Live web pilot · SwiftUI simulator preview",
      highlight: "20/20 eval scenarios passed · Atomic AI budget ledger · 109 tests",
      problem:
        "Unconstrained chat-based fitness AIs hallucinate unsafe exercises, ignore equipment or injury constraints, lose track of user state, and expose apps to runaway LLM token costs.",
      user:
        "Adults training 2–4 days/week who need structured four-week blocks, real-life workout adaptations (missed days, short sessions, low recovery, pain), and cross-device web + iOS sync.",
      workflow:
        "Architected a single Cloudflare Worker backend (ES modules, Fetch API) backed by Cloudflare D1 (SQLite + Drizzle ORM) with revision-based compare-and-swap sync and a separate native SwiftUI (iOS/iPadOS 17+) client using Keychain and SFSpeechRecognizer. Built a central 13-intent 'coach brain' with deterministic safety overrides, a 6-type JSON-schema adaptation engine with dynamically filtered exercise enums, and an atomic reserve-before-call budget ledger (3¢/request against a 200¢ cap).",
      proof:
        "Evaluated the intake flow across 20 scripted synthetic scenarios (20/20 reached review with 0 API errors; 19/20 captured all 7 required fields; benchmarked GPT-4.1 mini over nano models after reliability checks). Hardened auth with PBKDF2-SHA-256 (100k iterations) + HMAC-signed state, backed by 82 automated Node tests and 27 Swift core tests.",
      techStack: [
        "Cloudflare Workers",
        "Cloudflare D1 (SQLite)",
        "Drizzle ORM",
        "OpenAI Responses API",
        "JavaScript ESM",
        "Swift / SwiftUI",
        "Keychain & Speech",
        "Node Test Runner",
      ],
      codeTitle: "budgetLedger.js · Atomic Reserve-Before-Call AI Cost Guard",
      codeSnippet: `// Atomic reserve-before-call in Cloudflare D1 prevents runaway LLM spend
const result = await db.prepare(\`
  UPDATE ai_budget_ledger
  SET spent_cents = spent_cents + ?1,
      request_count = request_count + 1
  WHERE id = 'global'
    AND spent_cents + ?1 <= cap_cents
  RETURNING spent_cents, cap_cents
\`).bind(RESERVE_CENTS).first();

if (!result) throw new BudgetExceededError("Shared AI cap reached");`,
      liveUrl: "https://stride-personal-coach.pavansalkineni.chatgpt.site",
      repoUrl: "https://github.com/psalkineni-553/stride-personal-coach",
    },
    {
      id: "gemini-ai-guidance",
      title: "Stateful AI Guidance Architecture & Trust Boundary",
      role: "AI/ML Data Engineer · Personal Project",
      period: "2026",
      category: "data-ai",
      categoryLabel: "Data & AI Systems",
      highlight: "303 passing backend tests · Deterministic LLM validation",
      problem:
        "Long-running AI guidance apps suffer database corruption when unvalidated LLM outputs mutate persistent user profiles directly or when multi-step post-processing fails mid-transaction.",
      user:
        "Users in multi-session coaching relationships who need durable relational domain memory, explicit human-in-the-loop plan approvals, and strict state integrity.",
      workflow:
        "Built a Python 3.13 / FastAPI + PostgreSQL (SQLAlchemy 2.0, Alembic) backend paired with Google Gemini structured JSON outputs and a Next.js 16 / React 19 UI. Created an explicit provider/server trust boundary: LLM profile observations must pass Unicode normalization, exact contiguous evidence matching, and destructive-write rejection before committing in an isolated post-processing transaction.",
      proof:
        "Modeled a normalized Goal → ActionPlan → WorkoutSessionTemplate → ExercisePrescription hierarchy with DB-level constraints and SQLAlchemy selectinload eager loading to eliminate N+1 queries. Verified schema validation, 3-state readiness evaluation, idempotent replay, and Alembic migration reversibility with 303 passing automated backend tests.",
      techStack: [
        "Python 3.13",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy 2.0",
        "Alembic",
        "Pydantic",
        "Google Gemini",
        "Next.js 16 / React 19",
        "pytest / Ruff",
        "Docker Compose",
      ],
      codeTitle: "profile_validator.py · LLM/Server Trust Boundary",
      codeSnippet: `def apply_profile_observations(session: Session, turn_text: str, candidates: list[Observation]):
    # Separate transaction from conversation commit for atomic rollback & replay
    verified = []
    for cand in candidates:
        if not has_exact_contiguous_evidence(turn_text, cand.evidence_quote):
            record_rejection(cand, reason="UNSUPPORTED_BY_EVIDENCE")
            continue
        if is_destructive_overwrite(session, cand):
            record_rejection(cand, reason="DESTRUCTIVE_WRITE_BLOCKED")
            continue
        verified.append(map_canonical_value(cand))
    persist_verified_updates(session, verified)`,
      repoUrl: "https://github.com/psalkineni-553/cons",
    },
    {
      id: "xcommand-cloud",
      title: "xCommand Cloud — Ephemeral Container Orchestration SaaS",
      role: "Founder & Data Infrastructure Engineer · Live Product",
      period: "2026 · Ongoing",
      category: "cloud-product",
      categoryLabel: "Cloud & Product",
      highlight: "218 commits · <60s Docker/Traefik provisioning · Live SaaS",
      problem:
        "Automation engineers testing n8n workflows faced high setup friction for short-term private environments, while manual container lifecycle management left orphaned resources running.",
      user:
        "Developers and automation teams needing instant, SSL-secured, isolated n8n workspaces on free, 24-hour, or 5-day plans without managing infrastructure.",
      workflow:
        "Engineered a FastAPI + PostgreSQL control plane integrating Stripe Checkout and webhook-driven fulfillment to orchestrate per-customer Docker containers behind Traefik dynamic routing and automatic Let's Encrypt SSL. Added background worker and janitor services to reap expired instances, an OpenAI support assistant, and full Prometheus/Grafana/cAdvisor/node-exporter observability.",
      proof:
        "Shipped and operated a live production SaaS (218 commits) with a React/TypeScript/Tailwind/shadcn/ui frontend displaying live free-plan capacity, provisioning private isolated containers in under 60 seconds with automated health checks and lifecycle cleanup.",
      techStack: [
        "FastAPI",
        "Python",
        "PostgreSQL",
        "Docker & Compose",
        "Traefik",
        "Stripe API",
        "Prometheus & Grafana",
        "OpenAI API",
        "React / TypeScript / shadcn",
      ],
      codeTitle: "traefik_labels.yml · Per-Tenant Dynamic SSL Routing",
      codeSnippet: `# Dynamically attached per-workspace Docker labels for <60s provisioning
labels:
  - "traefik.enable=true"
  - "traefik.http.routers.ws-\${WORKSPACE_ID}.rule=Host(\`\${WORKSPACE_ID}.xcommand.cloud\`)"
  - "traefik.http.routers.ws-\${WORKSPACE_ID}.entrypoints=websecure"
  - "traefik.http.routers.ws-\${WORKSPACE_ID}.tls.certresolver=letsencrypt"
  - "xcommand.expires_at=\${EXPIRY_ISO_UTC}"`,
      liveUrl: "https://www.xcommand.cloud/",
      repoUrl: "https://github.com/vulkanCommand/xcommand-n8n-rental",
    },
    {
      id: "daylife-digest",
      title: "DayLife — Provider-Agnostic AI Daily Digest",
      role: "AI & Full-Stack Engineer · Personal Project (In Progress)",
      period: "Dec 2026",
      category: "data-ai",
      categoryLabel: "Data & AI Systems",
      status: "In progress · Mock-tested (23 pytest)",
      highlight: "OAuth 2.0 PKCE · Claude/OpenAI/Rules fallback · 23 tests",
      problem:
        "High-volume daily inboxes bury actionable deadlines inside newsletters and FYI threads, and hard-coding a single LLM vendor creates brittle lock-in when models fail or change pricing.",
      user:
        "Busy professionals wanting a structured daily digest split into Needs Action (with extracted deadlines and urgency flags), FYI, and promotional noise counts.",
      workflow:
        "Built a FastAPI + React (Vite) triage app connecting to Gmail via OAuth 2.0 with PKCE, state verification, read-only scope, and token refresh. Designed a provider-agnostic AI classification layer that swaps Claude, OpenAI, or a deterministic rules-based fallback by config, validating all structured JSON outputs through Pydantic schemas.",
      proof:
        "Verified classification logic, deadline urgency rules, Gmail message parsing, and OAuth routes with 23 automated pytest tests using mocked external services, paired with a Wallet-style React archive UI supporting loading, empty, and error states.",
      techStack: [
        "Python",
        "FastAPI",
        "React (Vite)",
        "Gmail API",
        "OAuth 2.0 (PKCE)",
        "Claude API",
        "OpenAI API",
        "Pydantic",
        "pytest",
      ],
      codeTitle: "classifier.py · Provider-Agnostic Typed Extraction",
      codeSnippet: `class DigestItem(BaseModel):
    subject: str
    bucket: Literal["needs_action", "fyi", "promotional"]
    deadline_iso: Optional[date] = None
    urgency: Literal["overdue", "due_soon", "normal"] = "normal"

def classify_inbox(messages: list[EmailMessage], provider: LLMProvider) -> DailyDigest:
    raw = provider.extract_structured(messages, schema=DailyDigest)
    return DailyDigest.model_validate(raw)  # Enforces typed contract`,
    },
    {
      id: "outamation-ocr",
      title: "Unstructured Document Intelligence & Validation Pipeline",
      role: "Data Extraction Extern @ Outamation",
      period: "Dec 2025 – Feb 2026",
      category: "work",
      categoryLabel: "Work Experience",
      highlight: "Hybrid OCR + LLM extraction · Cross-field Python QA",
      problem:
        "High volumes of scanned PDFs, invoices, and forms lacked uniform schemas, producing OCR noise, inconsistent vendor naming, and cross-field contradictions that broke downstream uploads.",
      user:
        "Enterprise operations and analytics teams requiring clean, standardized CSV/Excel datasets extracted reliably from unstructured business documents.",
      workflow:
        "Organized traceable ingestion by date/client/type and built a hybrid pipeline combining OCR for scanned documents, rule-based regex/anchors for predictable layouts, and LLM-based structured JSON extraction for complex documents, gated by Python normalization and QA scripts.",
      proof:
        "Standardized dates to YYYY-MM-DD, parsed numeric currency totals, resolved vendor entity variations (e.g., 'SBI Bank' → 'State Bank of India'), flagged duplicate records, and enforced cross-field business rules (due_date >= invoice_date) before export.",
      techStack: ["Python", "OCR", "LLM Structured JSON", "Regex", "CSV / Excel", "Data QA"],
      codeTitle: "validate_invoice.py · Cross-Field QA Gate",
      codeSnippet: `def validate_invoice_record(record: dict) -> dict:
    record["invoice_date"] = parse_iso_date(record["invoice_date"])
    record["due_date"] = parse_iso_date(record["due_date"])
    if record["due_date"] < record["invoice_date"]:
        raise DataQualityError("Cross-field violation: due_date < invoice_date")

    record["vendor"] = normalize_entity_name(record["vendor"])
    record["amount"] = parse_numeric_currency(record["amount"])
    return record`,
    },
    {
      id: "tcs-sbi-banking",
      title: "Core Banking Batch Monitoring & Production Triage",
      role: "Assistant System Engineer @ TCS (Client: SBI)",
      period: "Jan 2024 – Dec 2024",
      category: "work",
      categoryLabel: "Work Experience",
      highlight: "TCS BaNCS core banking · Oracle PL/SQL · Autosys batch ops",
      problem:
        "P1/P2 production incidents and failed overnight batch jobs in core banking systems threaten live accounts, payments, and loan operations across millions of customers.",
      user:
        "State Bank of India operations staff, DBAs, and development teams requiring uninterrupted banking availability and rapid root-cause resolution.",
      workflow:
        "Continuously monitored TCS BaNCS dashboards, Red Hat UNIX/Linux logs, and Autosys batch schedules. Executed immediate Oracle SQL/PL-SQL validation queries to diagnose data anomalies, routed escalations under strict SOPs, and maintained zero-loss shift handover logs.",
      proof:
        "Sustained live core-banking stability across production queues, authored searchable incident runbooks, and identified recurring failure patterns that fed permanent automation fixes to reduce repeat tickets.",
      techStack: [
        "Oracle SQL",
        "PL/SQL",
        "Red Hat Linux / UNIX",
        "Shell Scripting",
        "Autosys",
        "TCS BaNCS",
        "ITSM",
      ],
      codeTitle: "batch_triage.sql · Oracle PL/SQL Validation",
      codeSnippet: `-- Proactively isolate failed daily banking batch records for P1/P2 triage
SELECT
  b.job_name,
  t.account_id,
  t.txn_status,
  t.error_code
FROM daily_transactions t
JOIN autosys_batch_runs b ON b.batch_id = t.batch_id
WHERE t.txn_status = 'FAILED'
  AND t.batch_date = TRUNC(SYSDATE)
ORDER BY b.priority_level ASC;`,
    },
  ] as CaseStudy[],
};
