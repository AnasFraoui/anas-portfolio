import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Clock } from "lucide-react";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPost, getPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import { PostCard } from "@/components/blog/PostCard";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { BrandIcon } from "@/components/ui/BrandIcon";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

/** Placeholder utilisé quand il n'y a encore aucun article (l'export statique exige au moins une page). */
const EMPTY = "_";

export function generateStaticParams() {
  const params = locales.flatMap((locale) => getPosts(locale).map((p) => ({ locale, slug: p.slug })));
  return params.length ? params : locales.map((locale) => ({ locale, slug: EMPTY }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return { robots: { index: false } };
  return pageMetadata({
    locale,
    path: `/blog/${slug}/`,
    title: post.title,
    description: post.description,
    image: post.cover,
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) notFound();
  const dict = getDictionary(locale);

  const related = getPosts(locale)
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 2);

  const url = encodeURIComponent(`${site.url}/${locale}/blog/${slug}/`);
  const shares = [
    { name: "linkedin", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { name: "x", href: `https://x.com/intent/post?url=${url}&text=${encodeURIComponent(post.title)}` },
  ];

  return (
    <>
      <ReadingProgress />
      <article className="pt-32 sm:pt-40">
        <header className="container-x max-w-4xl">
          <Link href={`/${locale}/blog/`} className="label mb-10 inline-flex items-center gap-2 hover:text-fg">
            <ArrowLeft className="size-3.5" />
            {dict.blog.back}
          </Link>
          {post.draft && (
            <p className="mb-6 inline-block bg-lime px-3 py-1 font-mono text-[11px] font-semibold uppercase text-on-lime">
              {dict.blog.draft}
            </p>
          )}
          <p className="label mb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-accent-ink">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3" />
              {post.readingTime} {dict.blog.minRead}
            </span>
          </p>
          <h1 className="display text-[clamp(2.8rem,8vw,6rem)]">{post.title}</h1>
          <p className="mt-6 text-xl text-muted">{post.description}</p>
        </header>

        {post.cover && (
          <div className="container-x mt-12">
            <div className="aspect-[21/9] overflow-hidden border border-line bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.cover} alt="" className="size-full object-cover" />
            </div>
          </div>
        )}

        <div className="container-x max-w-3xl py-16">
          <div className="prose-article">
            <MDXRemote source={post.content} />
          </div>

          <div className="mt-16 flex items-center gap-3 border-t border-line pt-8">
            <span className="label mr-2">{dict.blog.share}</span>
            {shares.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${dict.blog.share} — ${s.name}`}
                className="grid size-10 place-items-center border border-line transition-colors hover:border-accent hover:text-accent-ink"
              >
                <BrandIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="container-x">
            <h2 className="display mb-6 text-[clamp(2.5rem,6vw,4.5rem)]">{dict.blog.related}</h2>
            <ul className="border-t border-line">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} locale={locale} minRead={dict.blog.minRead} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
