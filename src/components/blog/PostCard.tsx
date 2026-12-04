import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/format";

export function PostCard({ post, locale, minRead }: { post: PostMeta; locale: Locale; minRead: string }) {
  return (
    <Link
      href={`/${locale}/blog/${post.slug}/`}
      className="group grid gap-6 border-b border-line py-8 transition-colors sm:grid-cols-[200px_1fr_auto] sm:items-center"
    >
      <div className="aspect-[16/10] overflow-hidden border border-line bg-surface-2">
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div>
        <p className="label mb-2 flex flex-wrap gap-x-3">
          <span className="text-accent-ink">{post.category}</span>
          <span>{formatDate(post.date, locale)}</span>
          <span>
            {post.readingTime} {minRead}
          </span>
        </p>
        <h2 className="font-display text-3xl leading-none font-extrabold uppercase transition-colors group-hover:text-accent-ink sm:text-4xl">
          {post.title}
        </h2>
        <p className="mt-2 text-muted">{post.description}</p>
      </div>
      <span className="hidden size-12 place-items-center border border-line transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-on-lime sm:grid">
        <ArrowUpRight className="size-5" />
      </span>
    </Link>
  );
}
