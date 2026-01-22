import Layout from "@/components/Layout";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { posts } from "@/lib/posts";

interface BlogSection {
  title: string;
  count: number;
  description: string;
  posts: typeof posts;
  color: string; // For the gradient header
}

export default function Blog() {
  const { t } = useLanguage();

  // Group posts by category (simulated for now, as posts.ts doesn't have category yet, we'll just distribute them)
  // In a real app, you'd filter by category property on the post object
  const sections: BlogSection[] = [
    {
      title: t.blog.sections.ml,
      count: 16,
      description: t.blog.sections.mlDesc,
      color: "from-yellow-200 via-orange-300 to-red-300",
      posts: posts.slice(0, 2) // Simulating filtered posts
    },
    {
      title: t.blog.sections.dev,
      count: 22,
      description: t.blog.sections.devDesc,
      color: "from-gray-800 to-gray-600",
      posts: posts.slice(2, 4)
    },
    {
      title: t.blog.sections.life,
      count: 5,
      description: t.blog.sections.lifeDesc,
      color: "from-red-500 to-orange-500",
      posts: [] // No posts for this category yet in our mock data
    },
    {
      title: t.blog.sections.misc,
      count: 6,
      description: t.blog.sections.miscDesc,
      color: "from-gray-200 to-gray-400",
      posts: []
    }
  ];

  return (
    <Layout>
      <div className="container max-w-5xl py-10">
        <h1 className="text-4xl font-bold mb-12">{t.blog.title}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section) => (
            <div key={section.title} className="group relative flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md">
              {/* Decorative Header */}
              <div className={`h-24 w-full bg-gradient-to-r ${section.color}`} />
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-lg font-semibold">{section.title}</h2>
                    <span className="text-xs text-muted-foreground">{section.count} {t.links.postsCount}</span>
                  </div>
                  <p className="text-sm text-muted-foreground italic">{section.description}</p>
                </div>
                
                <div className="space-y-3 mt-auto">
                  {section.posts.length > 0 ? (
                    section.posts.map((post) => (
                      <Link key={post.slug} href={`/blog/${post.slug}`} className="block group/link">
                        <span className="text-sm font-medium highlight-link px-0.5 group-hover/link:text-foreground cursor-pointer">
                          {post.title}
                        </span>
                      </Link>
                    ))
                  ) : (
                    <div className="text-sm text-muted-foreground italic">No recent posts</div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {/* Coming Soon Section */}
          <div className="group relative flex flex-col overflow-hidden rounded-lg border border-dashed bg-muted/30 text-muted-foreground">
             <div className="p-6 flex-1 flex flex-col justify-center h-full min-h-[200px]">
                <h2 className="text-lg font-semibold mb-1">{t.blog.sections.management}</h2>
                <span className="text-xs uppercase tracking-wider mb-2">{t.blog.comingSoon}</span>
                <p className="text-sm italic">{t.blog.sections.managementDesc}</p>
             </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <Link href="/blog/all" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
            {t.blog.viewAll}
          </Link>
        </div>
      </div>
    </Layout>
  );
}
