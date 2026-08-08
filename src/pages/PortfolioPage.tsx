import { Badge, Container, SectionTitle } from "../components/ui";
import { Seo } from "../components/seo/Seo";
import { usePortfolio } from "../hooks/usePortfolio";
import { PortfolioFilters } from "../components/portfolio/PortfolioFilters";
import { PortfolioGrid } from "../components/portfolio/PortfolioGrid";
import { ProjectCard } from "../components/cards";
import { Reveal } from "../components/ui";

export function PortfolioPage() {
  const { filteredProjects, featuredProjects, categories, activeCategory, query, featuredOnly, loading, setActiveCategory, setQuery, setFeaturedOnly } = usePortfolio();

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

          <PortfolioFilters
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            query={query}
            onQueryChange={setQuery}
            featuredOnly={featuredOnly}
            onFeaturedOnlyChange={setFeaturedOnly}
          />

          {loading ? (
            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center text-text-secondary">
              Loading portfolio content...
            </div>
          ) : (
            <PortfolioGrid projects={filteredProjects} />
          )}
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Featured work"
            title="A curated snapshot of the work that best represents the approach."
            description="These featured projects are a strong starting point for clients who want a quick read on quality, depth, and execution."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
