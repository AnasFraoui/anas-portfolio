import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { PostCard } from "@/components/blog/PostCard";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "/blog/", title: dict.blog.title, description: dict.blog.intro });
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const posts = getPosts(locale);

  return (
    <>
      <PageHeader label={dict.blog.label} title={dict.blog.title} intro={dict.blog.intro} />
      <section className="container-x py-12 lg:py-20">
        {posts.length === 0 ? (
          <div className="card speed-lines p-10 text-center sm:p-16">
            <p className="font-display text-4xl font-extrabold uppercase">{dict.blog.empty}</p>
          </div>
        ) : (
          <ul className="border-t border-line">
            {posts.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} locale={locale} minRead={dict.blog.minRead} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
