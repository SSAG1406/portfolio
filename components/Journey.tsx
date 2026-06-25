import { journey } from "@/lib/profile";
import Reveal from "./Reveal";

export default function Journey() {
  return (
    <section id="journey" className="section-pad border-t hairline bg-ink-raised/40">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow mb-4">Journey</p>
        </Reveal>

        <div className="mt-10 border-l hairline ml-1.5">
          {journey.map((j, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="relative pl-8 pb-10 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-brass" />
                <p className="font-mono text-xs text-brass tracking-widest2 uppercase">{j.when}</p>
                <h3 className="font-display text-lg text-parchment mt-1">{j.title}</h3>
                <p className="font-sans text-sm text-parchment-dim mt-1 max-w-prose">{j.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
