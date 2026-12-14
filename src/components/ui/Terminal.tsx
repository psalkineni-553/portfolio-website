"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";

type Command = "skills" | "experience" | "education" | "links";

const COMMANDS: { id: Command; label: string }[] = [
  { id: "skills", label: "./skills" },
  { id: "experience", label: "./experience" },
  { id: "education", label: "./education" },
  { id: "links", label: "./live-links" },
];

export function Terminal() {
  const [activeCommand, setActiveCommand] = useState<Command | null>("skills");

  return (
    <div className="w-full max-w-4xl mx-auto mt-14 rounded-2xl overflow-hidden bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/60 shadow-2xl">
      <div className="flex items-center px-4 py-3 bg-zinc-950/70 border-b border-zinc-800/60">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
        </div>
        <div className="mx-auto text-xs font-mono text-zinc-500">pavan@portfolio ~ zsh</div>
      </div>

      <div className="p-6 font-mono text-sm">
        <div className="flex flex-col gap-4">
          <div className="text-zinc-400 text-xs sm:text-sm">
            Select a command to inspect skills, production experience, education, or live deployments:
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {COMMANDS.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={() => setActiveCommand(activeCommand === cmd.id ? null : cmd.id)}
                className={`hover:text-indigo-400 transition-colors flex items-center gap-2 cursor-pointer ${
                  activeCommand === cmd.id ? "text-indigo-400 font-semibold" : "text-zinc-300"
                }`}
              >
                <span className="text-emerald-400">➜</span> {cmd.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeCommand === "skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-zinc-300 border-l border-zinc-800 pl-4 overflow-hidden"
              >
                <div className="py-2 grid gap-5 sm:grid-cols-2">
                  {PORTFOLIO_DATA.skills.map((s) => (
                    <div key={s.category}>
                      <span className="text-indigo-400 font-semibold tracking-tight text-xs uppercase">
                        {s.category}
                      </span>
                      <div className="text-zinc-400 mt-1.5 text-xs leading-relaxed">
                        {s.items.join(" • ")}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeCommand === "experience" && (
              <motion.div
                key="experience"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-zinc-300 border-l border-zinc-800 pl-4 overflow-hidden"
              >
                <div className="py-2 flex flex-col gap-7">
                  {PORTFOLIO_DATA.experience.map((exp) => (
                    <div key={exp.company}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-1">
                        <span className="text-indigo-400 font-semibold">{exp.company}</span>
                        <span className="text-zinc-500 text-xs">{exp.period}</span>
                      </div>
                      <div className="text-zinc-200 mb-2.5 text-xs">{exp.role}</div>
                      <ul className="text-zinc-400 text-xs list-disc list-outside ml-4 space-y-1.5 leading-relaxed">
                        {exp.details.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeCommand === "education" && (
              <motion.div
                key="education"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-zinc-300 border-l border-zinc-800 pl-4 overflow-hidden"
              >
                <div className="py-2 flex flex-col gap-6">
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div key={edu.degree}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-1">
                        <span className="text-indigo-400 font-semibold">{edu.degree}</span>
                        <span className="text-zinc-500 text-xs">{edu.period}</span>
                      </div>
                      <div className="text-zinc-300 text-xs mb-2">{edu.school}</div>
                      {edu.highlights.map((h, idx) => (
                        <p key={idx} className="text-zinc-400 text-xs leading-relaxed">
                          {h}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeCommand === "links" && (
              <motion.div
                key="links"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 text-zinc-300 border-l border-zinc-800 pl-4 overflow-hidden"
              >
                <div className="py-2 grid gap-3 sm:grid-cols-2 text-xs">
                  <a
                    href="https://www.xcommand.cloud/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors"
                  >
                    <div className="text-indigo-400 font-semibold">xCommand Cloud ↗</div>
                    <div className="text-zinc-400 mt-1">Live n8n container rental SaaS</div>
                  </a>
                  <a
                    href="https://stride-personal-coach.pavansalkineni.chatgpt.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors"
                  >
                    <div className="text-indigo-400 font-semibold">Stride AI Trainer ↗</div>
                    <div className="text-zinc-400 mt-1">Live V1 web pilot (Cloudflare Workers + D1)</div>
                  </a>
                  <a
                    href="https://github.com/psalkineni-553/cons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors"
                  >
                    <div className="text-indigo-400 font-semibold">Gemini AI Guidance Repo ↗</div>
                    <div className="text-zinc-400 mt-1">FastAPI + Postgres + 303 tests</div>
                  </a>
                  <a
                    href={PORTFOLIO_DATA.profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors"
                  >
                    <div className="text-indigo-400 font-semibold">GitHub Profile ↗</div>
                    <div className="text-zinc-400 mt-1">github.com/psalkineni-553</div>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
