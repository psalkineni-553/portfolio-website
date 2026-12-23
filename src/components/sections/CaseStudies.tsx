"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RETAIL_CASE_PATH } from "@/lib/retail-case-study";
import { PORTFOLIO_DATA, type CaseStudyCategory } from "@/lib/data";
import { ExternalLink, Code2, Sparkles, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

type FilterValue = "all" | CaseStudyCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Work (9)" },
  { value: "work", label: "Production Experience (4)" },
  { value: "data-ai", label: "Data & AI Systems (4)" },
  { value: "cloud-product", label: "Cloud & Product (1)" },
];

export function CaseStudies() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleStudies =
    filter === "all"
      ? PORTFOLIO_DATA.caseStudies
      : PORTFOLIO_DATA.caseStudies.filter((item) => item.category === filter);

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100 mb-4">
              Engineering Case Studies
            </h2>
            <p className="text-zinc-400 max-w-2xl leading-relaxed">
              Every project follows a production engineering narrative: real problem, target users,
              workflow architecture, and verifiable proof across ETL/ELT, schema design, data quality,
              and AI systems.
            </p>
            <Link href={RETAIL_CASE_PATH} className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-indigo-200 mt-5">
              Featured: the verified retail ELT case study <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                  filter === f.value
                    ? "bg-indigo-600 text-white border-indigo-500"
                    : "bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-28">
          {visibleStudies.map((project) => (
            <motion.article
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 pb-24 border-b border-zinc-900 last:border-b-0 last:pb-0"
            >
              {/* Sticky Left Sidebar */}
              <div className="lg:col-span-5 relative">
                <div className="lg:sticky lg:top-20">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-indigo-400">
                      {project.role}
                    </span>
                    <span className="text-xs text-zinc-600">•</span>
                    <span className="text-xs font-mono text-zinc-500">{project.period}</span>
                  </div>

                  <h3 className="text-2xl md:text-[1.65rem] font-bold tracking-tight text-zinc-100 mb-4 leading-snug">
                    {project.title}
                  </h3>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-6">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.highlight}</span>
                  </div>

                  {project.status && (
                    <div className="text-xs font-mono text-zinc-500 mb-6">
                      Status: <span className="text-zinc-400">{project.status}</span>
                    </div>
                  )}

                  <div className="space-y-5">
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                        1. Problem
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                        2. User
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed">{project.user}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                        3. Workflow &amp; Architecture
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed">{project.workflow}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                        4. Engineering Proof
                      </div>
                      <p className="text-zinc-300 text-sm leading-relaxed">{project.proof}</p>
                    </div>
                  </div>

                  {project.caseStudyUrl && (
                    <Link href={project.caseStudyUrl} className="inline-flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-500 px-5 py-3 mt-7 text-sm font-semibold text-white transition-colors">
                      Read the full case study <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                  {(project.liveUrl || project.repoUrl) && (
                    <div className="flex flex-wrap items-center gap-5 mt-7">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors group"
                        >
                          Live Site
                          <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors group"
                        >
                          <Code2 className="w-4 h-4 text-zinc-400 group-hover:text-indigo-400 transition-colors" />
                          GitHub Repo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Code + Stack */}
              <div className="lg:col-span-7 flex flex-col justify-center gap-5 min-w-0">
                {project.proofImage && project.caseStudyUrl && (
                  <Link href={project.caseStudyUrl} className="block rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900/80 group">
                    <div className="flex items-center justify-between gap-3 px-5 py-3 text-xs font-mono text-emerald-300 border-b border-zinc-800">
                      <span>Original Snowflake verification</span><ArrowUpRight className="w-4 h-4 shrink-0" />
                    </div>
                    <Image src={project.proofImage} width={1120} height={550} sizes="(min-width: 1024px) 640px, 100vw" alt="Snowflake query result: original and zero-copy clone each contain 3,100 synthetic orders with identical financial totals" className="w-full h-auto" />
                    <p className="px-5 py-3 text-xs leading-relaxed text-zinc-400">Live trial execution · Synthetic retail data · Open the case study for full-size proof</p>
                  </Link>
                )}
                <div className="w-full bg-zinc-900/80 rounded-2xl border border-zinc-800/80 overflow-hidden shadow-2xl">
                  <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-950/70 border-b border-zinc-800/80">
                    <div className="flex gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <span className="text-xs font-mono text-zinc-400 truncate ml-4">
                      {project.codeTitle}
                    </span>
                  </div>
                  <div className="p-6 overflow-x-auto">
                    <pre className="text-xs sm:text-[13px] font-mono text-zinc-300 leading-relaxed">
                      <code>{project.codeSnippet}</code>
                    </pre>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-zinc-900/70 border border-zinc-800/80 text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
