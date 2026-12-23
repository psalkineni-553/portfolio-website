import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, Database, Download, FileJson, GitBranch, Layers3, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { RETAIL_CASE_PATH, RETAIL_CI, RETAIL_CODE, RETAIL_FILES, RETAIL_REPO, RETAIL_VALIDATION as evidence } from "@/lib/retail-case-study";

const origin = "https://pavansalkineni.vercel.app";
export const metadata: Metadata = {
  title: "Retail ELT Case Study | Pavan Kumar Salkineni",
  description: "A verified retail ELT platform: live Snowflake loading, six dbt models, 20 data checks, 19 Python tests, and Docker/Airflow backfills. Original screenshots and reproducible evidence.",
  alternates: { canonical: `${origin}${RETAIL_CASE_PATH}` },
  openGraph: {
    title: "Retail Revenue & Fulfillment | Engineering Case Study",
    description: "From raw retail feeds to reconciled reporting marts. Live Snowflake results, passing CI, and original screenshots.",
    url: `${origin}${RETAIL_CASE_PATH}`,
    type: "article",
    images: [{ url: `${origin}/case-studies/retail/snowflake-reconciliation.jpg`, width: 1120, height: 550, alt: "Actual Snowflake reconciliation result for 3,100 synthetic orders" }],
  },
  twitter: { card: "summary_large_image", images: [`${origin}/case-studies/retail/snowflake-reconciliation.jpg`] },
};

const facts = [
  { value: evidence.summary.orders.toLocaleString("en-US"), label: "Orders on Snowflake", note: "31 daily source batches" },
  { value: String(evidence.dbt.models_passed), label: "dbt models built", note: "Staging, facts and marts" },
  { value: String(evidence.dbt.tests_passed), label: "dbt checks passed", note: "On DuckDB and Snowflake" },
  { value: String(evidence.python_tests_passed), label: "Python tests passed", note: "Verified in GitHub Actions" },
];

const stages = [
  { number: "01", title: "Source feeds", text: "Daily orders, split payments and partial refunds", icon: FileJson },
  { number: "02", title: "Validate & load", text: "Python contracts, quarantine, PUT / COPY / MERGE", icon: ShieldCheck },
  { number: "03", title: "Model & test", text: "dbt staging → order fact → customer / daily marts", icon: Layers3 },
  { number: "04", title: "Reconcile & export", text: "Source-to-mart totals and verified KPI files", icon: CheckCircle2 },
];

const decisions = [
  { title: "Keep money exact", text: "Represent USD amounts as integer cents. Define net receipts as collected payments minus refunds, attributed to the original order date." },
  { title: "Prevent join fanout", text: "Aggregate payments and refunds separately before joining them to orders. Multiple payments and refunds must never multiply reported totals." },
  { title: "Make retries predictable", text: "Use keyed raw upserts and source update timestamps. Exact duplicates collapse, newer corrections win, and stale replays cannot undo them." },
  { title: "Gate report exports", text: "Record the source-load revision after a successful dbt build. Refuse CLI exports after another load or a failed build until the current data passes checks." },
];

function Heading({ number, title, children }: { number: string; title: string; children?: ReactNode }) {
  return <div className="mb-8"><p className="text-xs uppercase tracking-[0.18em] text-indigo-400 font-mono mb-3">{number}</p><h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">{title}</h2>{children && <p className="mt-4 max-w-3xl text-zinc-400 leading-relaxed">{children}</p>}</div>;
}

function ProofImage({ src, alt, title, description, width, height, source, sourceLabel }: { src: string; alt: string; title: string; description: string; width: number; height: number; source: string; sourceLabel: string }) {
  return <figure className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
    <div className="px-5 sm:px-7 py-5 flex flex-wrap items-center justify-between gap-3"><h3 className="text-base sm:text-lg font-semibold text-zinc-100">{title}</h3><a href={src} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-300 hover:text-indigo-200 inline-flex items-center gap-1.5">Open full-size screenshot <ArrowUpRight className="w-3.5 h-3.5" /></a></div>
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${title}`}><Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1280px) 1104px, calc(100vw - 48px)" className="w-full h-auto border-y border-zinc-800" /></a>
    <figcaption className="px-5 sm:px-7 py-5 text-sm text-zinc-400 leading-relaxed"><p>{description}</p><a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-indigo-300 hover:text-indigo-200">{sourceLabel}<ArrowUpRight className="w-3.5 h-3.5" /></a></figcaption>
  </figure>;
}

export default function RetailCaseStudy() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="border-b border-zinc-800/80"><div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap justify-between items-center gap-3"><Link href="/#work" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft className="w-4 h-4" />Back to case studies</Link><span className="text-xs font-mono text-zinc-500">Pavan Kumar Salkineni / Engineering</span></div></header>
      <article className="max-w-6xl mx-auto px-6">
        <section className="pt-16 sm:pt-24 pb-12 sm:pb-16">
          <div className="flex flex-wrap gap-3 items-center mb-7"><span className="text-xs font-mono uppercase tracking-wider text-indigo-300">Retail Revenue &amp; Fulfillment Platform</span><span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 text-xs text-emerald-300"><CheckCircle2 className="w-3.5 h-3.5" />Live Snowflake execution verified</span></div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.08] font-bold tracking-tight max-w-4xl">Reconciled retail reporting,<br className="hidden sm:block" /> <span className="text-indigo-400">with evidence.</span></h1>
          <p className="mt-7 max-w-3xl text-base sm:text-lg text-zinc-400 leading-relaxed">An ELT platform that turns orders, split payments and partial refunds into tested reporting marts. Built to handle duplicate events, late corrections and failed runs, then verified on a live Snowflake trial.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-zinc-500 mt-6"><span>Personal engineering project</span><span>December 2026</span><span>Python / SQL / Snowflake / dbt / Airflow</span></div>
          <div className="flex flex-wrap gap-3 mt-9"><a href={RETAIL_REPO} target="_blank" rel="noopener noreferrer" className="rounded-full px-5 py-3 bg-indigo-600 hover:bg-indigo-500 transition-colors inline-flex items-center gap-2 text-sm font-semibold"><GitBranch className="w-4 h-4" />Explore the code<ArrowUpRight className="w-4 h-4" /></a><a href="#evidence" className="rounded-full px-5 py-3 border border-zinc-700 hover:border-zinc-500 inline-flex items-center gap-2 text-sm text-zinc-200">See the proof<ArrowDown className="w-4 h-4" /></a></div>
          <p className="text-xs text-zinc-500 leading-relaxed mt-7 max-w-3xl">All retail data is deterministic and synthetic. The figures below demonstrate engineering correctness; they are not customer data, employer results or claims of business impact.</p>
        </section>

        <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900/40 mb-16 sm:mb-24">{facts.map((fact) => <div key={fact.label} className="p-5 sm:p-7 border-r border-b lg:border-b-0 border-zinc-800 last:border-r-0"><p className="text-3xl sm:text-4xl font-semibold text-zinc-100 tracking-tight">{fact.value}</p><p className="text-sm text-zinc-300 mt-3">{fact.label}</p><p className="text-xs text-zinc-500 mt-1.5">{fact.note}</p></div>)}</div>

        <section className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16 sm:mb-24"><div className="lg:col-span-4"><Heading number="01 / The problem" title="A report is only as reliable as its inputs." /></div><div className="lg:col-span-8 text-zinc-400 leading-relaxed space-y-5"><p>A retail reporting pipeline has to reconcile more than a sales total. One order can have multiple payment records and several partial refunds. Retry a load carelessly, or join those feeds at the wrong grain, and the daily report can look plausible while counting money twice.</p><p>I modeled that problem for a simulated finance and analytics team: reliable daily net receipts, customer activity and delivery performance, backed by enough audit evidence to explain every number.</p><div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5 text-sm"><span className="font-semibold text-indigo-300">Success criterion: </span>the same source history must produce the same financial totals after reruns, and Snowflake results must match the local baseline exactly.</div></div></section>

        <section className="mb-16 sm:mb-24"><Heading number="02 / Architecture" title="One data contract. Two verified execution paths.">The warehouse path was executed on Snowflake. Scheduling and historical backfills were verified separately with DuckDB in a Docker-based Airflow environment.</Heading><ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">{stages.map((stage, index) => <li key={stage.number} className="relative rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"><div className="flex items-center justify-between text-indigo-400 mb-7"><stage.icon className="w-5 h-5" /><span className="font-mono text-xs text-zinc-600">{stage.number}</span></div><h3 className="font-semibold text-zinc-100 mb-2">{stage.title}</h3><p className="text-sm text-zinc-400 leading-relaxed">{stage.text}</p>{index < 3 && <ArrowRight className="hidden lg:block w-4 h-4 text-zinc-500 absolute -right-2.5 top-1/2 z-10 bg-zinc-950" />}</li>)}</ol><div className="grid sm:grid-cols-2 gap-3 mt-3"><div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5"><p className="text-sm font-semibold text-indigo-300 flex items-center gap-2"><Database className="w-4 h-4" />Snowflake trial</p><p className="text-sm text-zinc-400 leading-relaxed mt-2">31 daily loads → 3,100 order facts → six dbt models → 20 passing checks → JSON and CSV exports.</p></div><div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"><p className="text-sm font-semibold text-zinc-200 flex items-center gap-2"><GitBranch className="w-4 h-4" />Airflow + DuckDB in Docker</p><p className="text-sm text-zinc-400 leading-relaxed mt-2">A daily DAG with extract, load, build/test and export tasks. Verified a scheduled run and January 5–7 backfills.</p></div></div></section>

        <section className="mb-16 sm:mb-24"><Heading number="03 / Engineering decisions" title="Design for the failures that change the answer." /><div className="grid sm:grid-cols-2 gap-5">{decisions.map((item) => <div key={item.title} className="rounded-xl border border-zinc-800 p-6"><h3 className="text-lg font-semibold text-zinc-100 mb-3">{item.title}</h3><p className="text-sm text-zinc-400 leading-relaxed">{item.text}</p></div>)}</div><div className="rounded-2xl border border-zinc-800 overflow-hidden mt-6"><div className="px-5 sm:px-7 py-4 border-b border-zinc-800 bg-zinc-900/60 flex flex-wrap justify-between gap-3"><span className="text-xs sm:text-sm font-mono text-zinc-300">fct_orders.sql / actual model excerpt</span><a href={`${RETAIL_FILES}/dbt/models/marts/fct_orders.sql`} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-300 inline-flex gap-1 items-center">View complete model<ArrowUpRight className="w-3.5 h-3.5" /></a></div><pre className="p-5 sm:p-7 overflow-x-auto text-xs sm:text-sm leading-relaxed text-zinc-300"><code>{RETAIL_CODE}</code></pre></div></section>

        <section id="evidence" className="mb-16 sm:mb-24 scroll-mt-8"><Heading number="04 / Original proof" title="Inspect the results, not just the description.">Screenshots are captured from the original Snowflake and GitHub interfaces. They are cropped for readability and privacy; no result values have been changed.</Heading><div className="space-y-7"><ProofImage src="/case-studies/retail/snowflake-reconciliation.jpg" alt="Actual Snowflake worksheet: original and zero-copy clone each show 3,100 orders, 70,750,400 collected cents, 2,108,860 refunded cents and 68,641,540 net receipts cents" title="Live Snowflake: original and clone reconcile" description="Both tables contain 3,100 orders and exactly 68,641,540 cents in net receipts. The clone is transient, matching dbt’s Snowflake table type. These are sample-data totals, not business revenue generated by the project." width={1120} height={550} source={`${RETAIL_FILES}/docs/evidence/snowflake-validation.json`} sourceLabel="Inspect the versioned validation record" /><ProofImage src="/case-studies/retail/github-ci.jpg" alt="Original GitHub Actions job screenshot showing a successful run and 19 passing Python tests" title="GitHub Actions: 19 tests passed" description="The linked hosted run installs locked dependencies, passes the Python suite, then executes full-month reconciliation and replay assertions. CI uses DuckDB; the Snowflake build was executed separately in the live trial account." width={1480} height={620} source={RETAIL_CI} sourceLabel="Open the exact passing CI run" /></div></section>

        <section className="mb-16 sm:mb-24"><Heading number="05 / Verification" title="What was actually exercised" /><div className="overflow-x-auto rounded-2xl border border-zinc-800"><table className="w-full text-left text-sm min-w-[580px]"><thead className="bg-zinc-900/70 text-zinc-300"><tr><th scope="col" className="px-5 sm:px-7 py-4 font-medium">Scenario</th><th scope="col" className="px-5 py-4 font-medium">Verified result</th><th scope="col" className="px-5 py-4 font-medium">Environment</th></tr></thead><tbody className="text-zinc-400 divide-y divide-zinc-800">{[
          ["Financial reconciliation", "Source payments − refunds match order and daily marts", "DuckDB + live Snowflake"],
          ["Duplicate and stale replay", "Counts and amounts stay stable; newer corrections persist", "Python tests / local workload"],
          ["Interrupted load", "Raw changes roll back; a clean retry succeeds", "Python integration tests"],
          ["Bad source records", "Quarantine invalid rows; reject schema drift and orphans", "Python integration tests"],
          ["Failed or stale build", "CLI blocks exports until the current revision passes", "Python + real dbt tests"],
          ["Scheduling and backfill", "Scheduled run and three historical dates succeed", "Airflow + DuckDB / Docker"],
          ["Zero-copy clone", "3,100 rows and financial totals match the original", "Live Snowflake"],
        ].map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={index} className="px-5 sm:first:px-7 py-4 align-top leading-relaxed">{value}</td>)}</tr>)}</tbody></table></div><div className="mt-5 flex gap-3 p-5 rounded-xl border border-emerald-400/20 bg-emerald-400/5 text-sm text-zinc-400 leading-relaxed"><Check className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" /><p>A larger local workload processed <strong className="text-zinc-200">31,000 synthetic orders</strong> and replayed every batch without changing raw counts or amounts. This is a correctness and scale exercise; a single local timing is not a production performance guarantee.</p></div></section>

        <section className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16 sm:mb-24"><div className="lg:col-span-4"><Heading number="06 / Scope & lessons" title="Clear boundaries make the evidence useful." /></div><div className="lg:col-span-8 space-y-5 text-zinc-400 leading-relaxed"><p>Net receipts are a cash proxy: payments minus refunds in integer cents. They are attributed to the original order-date cohort and exclude tax, shipping, chargebacks, currency conversion and accounting revenue recognition.</p><p>Raw ingestion is incremental; marts rebuild in full. The report guard protects CLI exports, while atomic multi-mart publication and direct SQL consumer isolation remain future work.</p><p>The Snowflake trial used browser OAuth with an in-memory session. The warehouse was left suspended with one-minute auto-suspension. Unattended Snowflake execution from Airflow using a service key was not run; Fivetran and the dbt Semantic Layer product are outside this implementation.</p><p className="text-zinc-300">Two useful live-platform lessons: OAuth needed the Snowflake username rather than its email alias, and a dbt transient table required a transient clone. Both are documented with the implementation.</p></div></section>

        <section className="mb-16 sm:mb-24 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-9"><Heading number="07 / Reproduce & review" title="Follow the evidence back to the source." /><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{[
          { title: "Project repository", text: "Source, setup and tests", href: RETAIL_REPO, external: true },
          { title: "Exact CI run", text: "Hosted test execution", href: RETAIL_CI, external: true },
          { title: "Validation JSON", text: "Sanitized live Snowflake results", href: "/case-studies/retail/snowflake-validation.json", external: false },
          { title: "Daily reporting CSV", text: "31 synthetic order-date cohorts", href: "/case-studies/retail/daily-revenue.csv", external: false },
          { title: "Local benchmark JSON", text: "31,000-order replay evidence", href: "/case-studies/retail/local-benchmark.json", external: false },
          { title: "Runbook & learning guide", text: "Backfills, recovery and trade-offs", href: `${RETAIL_FILES}/docs/runbook.md`, external: true },
        ].map((item) => <a key={item.title} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} download={!item.external || undefined} className="rounded-xl border border-zinc-800 hover:border-indigo-500/50 transition-colors p-5 group"><div className="flex justify-between items-center gap-2"><span className="text-sm font-medium text-zinc-200 group-hover:text-white">{item.title}</span>{item.external ? <ArrowUpRight className="w-4 h-4 text-indigo-400 shrink-0" /> : <Download className="w-4 h-4 text-indigo-400 shrink-0" />}</div><p className="text-xs text-zinc-500 mt-2">{item.text}</p></a>)}</div><div className="mt-7 rounded-xl bg-zinc-950 border border-zinc-800 p-5 overflow-x-auto"><p className="text-xs text-zinc-500 font-mono mb-3">LOCAL QUICK START / PYTHON 3.12</p><pre className="text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed"><code>{`git clone ${RETAIL_REPO}.git
cd retail-revenue-fulfillment-platform
python3.12 -m venv .venv
source .venv/bin/activate
pip install '.[dev]'
retail demo --start 2026-01-01 --end 2026-01-31
pytest -q`}</code></pre></div></section>
      </article>
      <Footer />
    </main>
  );
}
