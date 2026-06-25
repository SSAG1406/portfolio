import { leadership } from "@/lib/profile";
import Reveal from "./Reveal";

export default function Leadership() {
  return (
    <section className="section-pad border-t hairline bg-ink-raised/40">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow mb-4">Beyond the lab</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {leadership.map((l, i) => (
            <Reveal key={l.title} delay={i * 70}>
              <div className="border hairline rounded-sm p-6 h-full">
                <h3 className="font-display text-lg text-parchment">{l.title}</h3>
                <p className="font-mono text-xs text-brass mt-1">{l.org}</p>
                <p className="font-sans text-sm text-parchment-dim leading-relaxed mt-3">{l.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
