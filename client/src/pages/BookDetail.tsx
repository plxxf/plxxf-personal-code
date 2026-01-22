import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { books } from "@/lib/books";
import { ArrowLeft, Calendar, Star } from "lucide-react";
import { Link, useRoute } from "wouter";
import NotFound from "./NotFound";

export default function BookDetail() {
  const { t, language } = useLanguage();
  const [, params] = useRoute("/books/:slug");
  const slug = params?.slug;

  const book = books.find((b) => b.slug === slug);

  if (!book) {
    return <NotFound />;
  }

  return (
    <Layout>
      <div className="container max-w-3xl py-10 md:py-20">
        <Link href="/books" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t.books.title}
        </Link>

        <article>
          <header className="mb-10 text-center">
            <div className={`w-32 aspect-[2/3] mx-auto mb-8 rounded-sm shadow-md flex flex-col items-center justify-center p-4 text-center ${book.coverColor}`}>
              <div className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-2 line-clamp-1">{book.author}</div>
              <div className="font-serif text-base leading-tight font-bold line-clamp-4">{book.title}</div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4">{book.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{book.author}</p>

            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < book.rating ? "fill-current" : "text-muted/30"}`} />
                ))}
              </div>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {t.books.readOn} {book.readDate}
              </span>
              <span>•</span>
              <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                {book.category}
              </span>
            </div>
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none text-lg leading-relaxed">
            <p>{book.review[language]}</p>
            {/* In a real app, this would be the full review content, potentially much longer */}
            <p className="mt-4">
              {language === 'en' 
                ? "This is a placeholder for the full review content. In a real application, this section would contain a more in-depth analysis, key takeaways, and personal reflections on the book. The summary provided on the list page serves as an introduction, while this page allows for a deep dive into the concepts and ideas presented by the author."
                : "这是完整书评内容的占位符。在实际应用中，本节将包含更深入的分析、主要收获以及对本书的个人反思。列表页提供的摘要作为介绍，而本页则允许深入探讨作者提出的概念和想法。"
              }
            </p>
          </div>
        </article>
      </div>
    </Layout>
  );
}
