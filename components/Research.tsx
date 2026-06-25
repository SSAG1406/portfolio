import { research } from "@/lib/profile";
import Reveal from "./Reveal";

export default function Research() {
  return (
    <section id="research" className="section-pad border-t hairline bg-ink-raised/40">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow mb-4">Research</p>
          <p className="font-sans text-base md:text-lg text-parchment-dim max-w-2xl leading-relaxed">
            {research.intro}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          <Reveal delay={60}>
            <h3 className="font-display text-xl text-parchment mb-5">The PRESENT framework</h3>
            <ul className="space-y-3">
              {research.components.map((c) => (
                <li key={c} className="flex gap-3 font-sans text-sm text-parchment-dim leading-relaxed">
                  <span className="text-brass mt-1">—</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="font-display text-xl text-parchment mb-5">Readout</h3>
            <div className="border hairline rounded-sm divide-y divide-ink-line">
              {research.metrics.map((m) => (
                <div key={m.label} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="font-sans text-sm text-parchment">{m.label}</p>
                    <p className="font-mono text-xs text-parchment-dim mt-0.5">{m.detail}</p>
                  </div>
                  <p className="font-mono text-base text-brass">{m.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <h3 className="font-display text-xl text-parchment mt-14 mb-5">Publications</h3>
          <div className="space-y-4">
            {research.publications.map((p) => (
              <div key={p.title} className="border-l-2 border-brass pl-5 py-1">
                <p className="font-sans text-parchment text-sm md:text-base">{p.title}</p>
                <p className="font-mono text-xs text-parchment-dim mt-1">
                  {p.venue} · {p.authors}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
