"use client";
import { useState } from "react";
import { posts, categories } from "@/data/posts";
import { BlogCard } from "./Common";
export function BlogGrid() {
  const [filter, setFilter] = useState("Tất cả");
  return (
    <>
      <div className="filters" aria-label="Lọc theo danh mục">
        {["Tất cả", ...categories].map((c) => (
          <button
            aria-pressed={filter === c}
            key={c}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="blog-grid">
        {posts
          .filter((p) => filter === "Tất cả" || p.category === filter)
          .map((p) => (
            <BlogCard post={p} key={p.slug} />
          ))}
      </div>
    </>
  );
}
