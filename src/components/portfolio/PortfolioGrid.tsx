import { ProjectCard } from "../cards";
import type { Project } from "../../types/content";

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  if (!projects.length) {
    return (
      <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center text-text-secondary">
        No projects match your filters. Try a different category or search term.
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
