import { BlogCard } from "../cards";
import type { BlogPost } from "../../types/content";

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) {
    return (
      <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center text-text-secondary">
        No blog posts match your filters. Try a different category, tag, or search term.
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
