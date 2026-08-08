import { Search } from "lucide-react";
import { Button, Input } from "../ui";

interface BlogFiltersProps {
  categories: string[];
  tags: string[];
  activeCategory: string;
  activeTag: string;
  query: string;
  onCategoryChange: (category: string) => void;
  onTagChange: (tag: string) => void;
  onQueryChange: (value: string) => void;
}

export function BlogFilters({
  categories,
  tags,
  activeCategory,
  activeTag,
  query,
  onCategoryChange,
  onTagChange,
  onQueryChange
}: BlogFiltersProps) {
  return (
    <div className="mt-12 grid gap-6">
      <div className="grid gap-4 lg:grid-cols-[1fr,0.7fr]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <Input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search articles"
            className="pl-10"
          />
        </label>
        <Button type="button" variant="secondary" onClick={() => { onCategoryChange("all"); onTagChange("all"); onQueryChange(""); }}>
          Reset filters
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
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

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="mb-4 text-sm uppercase tracking-[0.22em] text-text-secondary">Tags</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onTagChange("all")}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeTag === "all"
                  ? "border-brand-400 bg-brand-500/15 text-white"
                  : "border-white/10 bg-white/5 text-text-secondary hover:border-brand-400/40 hover:text-white"
              }`}
            >
              All
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onTagChange(tag)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  activeTag === tag
                    ? "border-brand-400 bg-brand-500/15 text-white"
                    : "border-white/10 bg-white/5 text-text-secondary hover:border-brand-400/40 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
