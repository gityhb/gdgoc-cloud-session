import { FolderKanban } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function Projects() {
  return (
    <FadeInSection className="section-card p-6 sm:p-8">
      <h2 className="text-xl font-semibold">Projects</h2>
      <div className="mt-4 grid gap-3">
        {portfolioData.projects.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-[#eadfcf] bg-white p-4"
          >
            <div className="flex items-center gap-2">
              <FolderKanban size={16} className="text-amber-700" />
              <h3 className="text-base font-semibold">{project.title}</h3>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#66584b]">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </FadeInSection>
  );
}
