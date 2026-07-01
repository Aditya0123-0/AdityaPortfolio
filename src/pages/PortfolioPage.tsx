import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Container, Input, Reveal, SectionTitle } from "../components/ui";
import { ProjectCard } from "../components/cards";
import { Seo } from "../components/seo/Seo";

export function PortfolioPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const categories = ["All", ...new Set(data.projects.map((project) => project.category))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return data.projects.filter((project) => {
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      const haystack = [project.title, project.summary, project.description, project.technologies.join(" ")].join(" ").toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, data.projects, query]);

  return (
    <>
      <Seo
        title="Portfolio"
        description="Selected projects, case studies, and production-style web experiences built for business outcomes."
      />

      <section>
        <Container className="py-16 lg:py-24">
          <div className="max-w-4xl space-y-6">
            <Badge>Portfolio</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">Selected work with enough depth to earn a real conversation.</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">
              Search by category, filter by intent, and inspect each case study to see how the layout, technology, and narrative work together.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    activeCategory === category
                      ? "border-brand-400/40 bg-brand-500/15 text-white"
                      : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects"
                className="pl-10"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {filtered.map((project) => (
              <Reveal key={project.id}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
