import { skills } from "@/lib/profile";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t hairline">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow mb-4">Skills</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10 mt-8">
          {Object.entries(skills).map(([group, items], i) => (
            <Reveal key={group} delay={i * 70}>
              <h3 className="font-display text-lg text-parchment mb-4">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
