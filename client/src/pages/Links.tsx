import Layout from "@/components/Layout";
import { Search } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import React from "react";

interface LinkItem {
  title: string;
  description: string;
  date: string;
  readTime: string;
  url: string;
  image?: string;
}

// Helper to replace placeholders like <0>text</0> with React elements
const Trans = ({ i18nKey, components }: { i18nKey: string, components: React.ReactNode[] }) => {
  const parts = i18nKey.split(/(<\d+>.*?<\/\d+>)/g);
  
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/<(\d+)>(.*?)<\/\d+>/);
        if (match) {
          const componentIndex = parseInt(match[1]);
          const content = match[2];
          const Component = components[componentIndex] as React.ReactElement;
          
          if (React.isValidElement(Component)) {
            return React.cloneElement(Component, { key: index }, content);
          }
          return content;
        }
        return part;
      })}
    </>
  );
};

export default function Links() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  
  const links: LinkItem[] = [
    {
      title: "Wisper Flow Founder Interview",
      description: "Wispr Flow CEO shares counter-trend hiring practices: defining values first, investing in managers early, and rejecting 1,000 candidates per hire.",
      date: "December 26, 2025",
      readTime: "1 min read",
      url: "#",
      image: "/images/links/wispr.jpg" // Placeholder
    },
    {
      title: "AGI Has Many Paths Forward",
      description: "Dan Fu argues AI systems vastly underutilize current hardware, with an order of magnitude more compute available.",
      date: "December 21, 2025",
      readTime: "1 min read",
      url: "#",
      image: "/images/links/agi.jpg" // Placeholder
    },
    {
      title: "Verifiability Predicts AI Automation",
      description: "Karpathy argues verifiability is the key predictor of which tasks AI can automate.",
      date: "December 21, 2025",
      readTime: "1 min read",
      url: "#",
      image: "/images/links/karpathy.jpg" // Placeholder
    },
    {
      title: "Karpathy's 2025 LLM Review",
      description: "Karpathy reflects on 2025's major LLM shifts: RLVR reasoning, vibe coding, Claude Code agents, and the jagged nature of AI intelligence.",
      date: "December 19, 2025",
      readTime: "1 min read",
      url: "#",
      image: "/images/links/llm.jpg" // Placeholder
    },
    {
      title: "Performance Tuning Best Practices",
      description: "Comprehensive guide to performance optimization covering estimation, measurement, algorithms, memory layout, and allocation strategies.",
      date: "December 19, 2025",
      readTime: "1 min read",
      url: "#",
      image: "/images/links/perf.jpg" // Placeholder
    }
  ];

  const filteredLinks = links.filter(link => 
    link.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    link.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-4">{t.links.title}</h1>
          <p className="text-muted-foreground">
            <Trans 
              i18nKey={t.links.subtitle}
              components={[
                <a href="#" className="highlight-link px-0.5 text-foreground">Simon Willison's approach to link blogging</a>
              ]}
            />
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 items-center justify-between border-b border-dashed border-border pb-8">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder={t.links.searchPlaceholder}
              className="w-full h-10 pl-9 pr-4 rounded-md border border-input bg-background text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-sm text-muted-foreground whitespace-nowrap">{filteredLinks.length} {t.links.postsCount}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{t.links.sort}</span>
              <select className="h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                <option value="default">Default</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="az">Title (A–Z)</option>
                <option value="za">Title (Z–A)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Links List */}
        <div className="space-y-12">
          {filteredLinks.map((link, index) => (
            <article key={index} className="group relative flex flex-col sm:flex-row gap-6">
              {/* Placeholder for image - in a real app this would be a real image */}
              <div className="shrink-0 w-full sm:w-32 h-32 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-xs overflow-hidden">
                 {/* Using a colored div as placeholder art */}
                 <div className={`w-full h-full bg-gradient-to-br ${index % 2 === 0 ? 'from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20' : 'from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20'}`}></div>
              </div>
              
              <div className="flex-1 space-y-2">
                <h2 className="text-xl font-semibold leading-tight">
                  <a href={link.url} className="highlight-link px-0.5 hover:text-foreground">
                    {link.title}
                  </a>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {link.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                  <time>{link.date}</time>
                  <span>•</span>
                  <span>{link.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Layout>
  );
}
