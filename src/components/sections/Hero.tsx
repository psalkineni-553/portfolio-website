import { Badge } from "@/components/ui/Badge";
import { Terminal } from "@/components/ui/Terminal";
import { PORTFOLIO_DATA } from "@/lib/data";
import { Database, Layers, Cpu, Server, MapPin, GraduationCap } from "lucide-react";

const BADGE_ICONS = [Database, Layers, Cpu, Server];

export function Hero() {
  const { profile, hero } = PORTFOLIO_DATA;

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950/0 to-zinc-950/0" />

      <div className="max-w-4xl mx-auto w-full">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-400 mb-6">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to Data, Analytics &amp; AI/ML Data Engineering roles
          </span>
          <span className="inline-flex items-center gap-1.5 text-zinc-500">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-1.5 text-zinc-500">
            <GraduationCap className="w-3.5 h-3.5 text-zinc-500" />
            {profile.availability}
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-8">
          {hero.badges.map((label, idx) => {
            const Icon = BADGE_ICONS[idx % BADGE_ICONS.length];
            return (
              <Badge key={label}>
                <Icon className="w-3.5 h-3.5 text-indigo-400" /> {label}
              </Badge>
            );
          })}
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-zinc-100 mb-6 leading-[1.06]">
          {hero.headlineLead}
          <span className="block text-indigo-400 text-2xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight mt-3">
            {hero.headlineAccent}
          </span>
        </h1>

        <p className="text-base md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10">
          {hero.description}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
          >
            View Case Studies
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-zinc-900 text-zinc-300 font-medium border border-zinc-800 hover:border-zinc-700 hover:text-white transition-colors"
          >
            Get in Touch
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full text-zinc-400 hover:text-zinc-100 text-sm font-mono transition-colors"
          >
            github.com/{profile.githubHandle} ↗
          </a>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
