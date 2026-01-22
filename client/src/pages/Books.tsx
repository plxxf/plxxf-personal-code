import Layout from "@/components/Layout";
import { Search, Star, Calendar, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { books } from "@/lib/books";
import { Link } from "wouter";

export default function Books() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  // Sort by date descending (newest first)
  const sortedBooks = [...books].sort((a, b) => new Date(b.readDate).getTime() - new Date(a.readDate).getTime());

  const filteredBooks = sortedBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          book.review[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <Layout>
      <div className="container max-w-4xl py-10">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">{t.books.title}</h1>
          <p className="text-muted-foreground text-lg">
            {t.books.subtitle}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder={t.books.searchPlaceholder}
              className="w-full h-12 pl-10 pr-4 rounded-lg border border-input bg-background text-base shadow-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Book Reviews Stream */}
        <div className="space-y-16">
          {filteredBooks.map((book) => (
            <article key={book.slug} className="flex flex-col md:flex-row gap-8 group">
              {/* Book Cover */}
              <div className="shrink-0 mx-auto md:mx-0">
                <Link href={`/books/${book.slug}`}>
                  <div className={`w-40 aspect-[2/3] rounded-sm shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md flex flex-col items-center justify-center p-4 text-center cursor-pointer ${book.coverColor}`}>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2 line-clamp-1">{book.author}</div>
                    <div className="font-serif text-lg leading-tight font-bold line-clamp-4">{book.title}</div>
                  </div>
                </Link>
              </div>

              {/* Review Content */}
              <div className="flex-1 space-y-4">
                <header className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <Link href={`/books/${book.slug}`}>
                      <h2 className="text-2xl font-bold leading-tight hover:text-primary transition-colors cursor-pointer">
                        {book.title}
                      </h2>
                    </Link>
                    <div className="flex items-center gap-1 text-yellow-400 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < book.rating ? "fill-current" : "text-muted/30"}`} />
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{book.author}</span>
                    <span className="hidden sm:inline">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {t.books.readOn} {book.readDate}
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold transition-colors border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                      {book.category}
                    </span>
                  </div>
                </header>

                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  <p className="leading-relaxed text-lg line-clamp-3">
                    {book.review[language]}
                  </p>
                </div>

                <div className="pt-2">
                  <Link href={`/books/${book.slug}`}>
                    <span className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors cursor-pointer group/btn">
                      {t.books.readOn} <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Layout>
  );
}
