import { Counter } from "@/components/ui/Counter";
import { PORTFOLIO_DATA } from "@/lib/data";

export function Metrics() {
  return (
    <section className="border-y border-zinc-900 bg-zinc-950/50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-zinc-900">
          {PORTFOLIO_DATA.metrics.map((metric, i) => (
            <div key={i} className="flex flex-col items-center text-center justify-start pt-6 sm:pt-2 lg:px-6">
              <div className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-100 mb-2">
                <Counter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
              </div>
              <div className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-2">
                {metric.label}
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-[220px]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
