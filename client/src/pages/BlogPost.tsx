import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { posts } from "@/lib/posts";
import { ArrowLeft } from "lucide-react";
import { Streamdown } from "streamdown";
import { Link, useRoute } from "wouter";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { t, language } = useLanguage();
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  return (
    <Layout>
      <div className="container max-w-3xl py-10 md:py-20">
        <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t.blog.title}
        </Link>

        <article>
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            <div className="text-muted-foreground">
              {post.date}, {post.year}
            </div>
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <Streamdown>
              {post.content[language]}
            </Streamdown>
          </div>
        </article>
      </div>
    </Layout>
  );
}
