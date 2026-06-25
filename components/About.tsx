import { about } from "@/lib/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section-pad border-t hairline">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow mb-4">About</p>
        </Reveal>

        <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 md:gap-16">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="font-sans text-base md:text-lg text-parchment-dim leading-relaxed max-w-prose">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <dl className="grid grid-cols-2 gap-6 border-t hairline pt-6 md:border-t-0 md:pt-0">
              {about.stats.map((s) => (
                <div key={s.label} className="border-l hairline pl-4">
                  <dd className="font-display text-2xl md:text-3xl text-brass">{s.value}</dd>
                  <dt className="font-mono text-[0.7rem] uppercase tracking-widest2 text-parchment-dim mt-1">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
