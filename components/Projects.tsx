import { getProjects } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default async function Projects() {
  const projects = await getProjects();
  return (
    <section id="projects" className="section-pad border-t hairline">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow mb-4">Projects</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {projects.map((p, i) => {
            const Wrapper = p.link ? "a" : "div";
            return (
              <Reveal key={p.name} delay={i * 70}>
                <Wrapper
                  {...(p.link ? { href: p.link, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group block h-full border hairline rounded-sm p-6 transition-colors hover:border-brass"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl text-parchment">{p.name}</h3>
                    {p.link && (
                      <ArrowUpRight
                        size={18}
                        className="text-parchment-dim group-hover:text-brass transition-colors flex-shrink-0 mt-1"
                      />
                    )}
                  </div>
                  <p className="font-sans text-sm text-brass mt-2">{p.tagline}</p>
                  <p className="font-sans text-sm text-parchment-dim leading-relaxed mt-3">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </Wrapper>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
