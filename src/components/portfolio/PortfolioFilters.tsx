import { Search } from "lucide-react";
import { Button, Input } from "../ui";

interface PortfolioFiltersProps {
  categories: string[];
  activeCategory: string;
  query: string;
  featuredOnly: boolean;
  onCategoryChange: (category: string) => void;
  onQueryChange: (value: string) => void;
  onFeaturedOnlyChange: (value: boolean) => void;
}

export function PortfolioFilters({
  categories,
  activeCategory,
  query,
  featuredOnly,
  onCategoryChange,
  onQueryChange,
  onFeaturedOnlyChange
}: PortfolioFiltersProps) {
  return (
    <div className="mt-12 grid gap-6">
      <div className="grid gap-4 lg:grid-cols-[1fr,0.7fr]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <Input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search projects"
            className="pl-10"
          />
        </label>
        <Button type="button" variant="secondary" onClick={() => { onCategoryChange("all"); onQueryChange(""); onFeaturedOnlyChange(false); }}>
          Reset filters
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr,auto]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="mb-4 text-sm uppercase tracking-[0.22em] text-text-secondary">Categories</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeCategory === "all"
                  ? "border-brand-400 bg-brand-500/15 text-white"
                  : "border-white/10 bg-white/5 text-text-secondary hover:border-brand-400/40 hover:text-white"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  activeCategory === category
                    ? "border-brand-400 bg-brand-500/15 text-white"
                    : "border-white/10 bg-white/5 text-text-secondary hover:border-brand-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-5 py-5 text-sm text-text-secondary">
          <span>Featured only</span>
          <input type="checkbox" checked={featuredOnly} onChange={(event) => onFeaturedOnlyChange(event.target.checked)} className="h-4 w-4 accent-brand-400" />
        </label>
      </div>
    </div>
  );
}
