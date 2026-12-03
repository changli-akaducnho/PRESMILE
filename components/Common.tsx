import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { postDate, type Post } from "@/data/posts";

export function Photo({
  file,
  alt,
  priority = false,
  sizes = "(max-width: 720px) 100vw, 50vw",
  className = "",
}: {
  file: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      className={className}
      src={"/images/" + file + ".webp"}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
    />
  );
}
export function Logo() {
  return (
    <Link href="/" className="wordmark" aria-label="iHave – Trang chủ">
      iH
      <span className="smile-letters">
        ave
        <svg viewBox="0 0 48 10" aria-hidden="true">
          <path
            d="M4 2 Q24 14 43 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </Link>
  );
}
export function SectionHeading({
  label,
  title,
  children,
}: {
  label?: React.ReactNode;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}</h2>
      {children}
    </div>
  );
}
export function Crumbs({ current }: { current: string }) {
  return (
    <nav className="crumbs" aria-label="Đường dẫn">
      <Link href="/">Trang chủ</Link>
      <ChevronRight size={14} />
      <span>{current}</span>
    </nav>
  );
}
export function Accordion({ items }: { items: string[][] }) {
  return (
    <div className="accordions">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function BlogCard({ post }: { post: Post }) {
  return (
    <Link className="blog-card" href={"/blog/" + post.slug}>
      <div className="blog-img">
        <Photo
          file={post.image}
          alt={post.description}
          sizes="(max-width:720px) 90vw, 30vw"
        />
      </div>
      <div className="post-meta">
        {post.category}
        <span>{postDate(post)}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </Link>
  );
}
