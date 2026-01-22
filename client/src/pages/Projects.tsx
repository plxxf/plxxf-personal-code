import Layout from "@/components/Layout";
import { Github, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Project {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; url: string; icon?: any }[];
  year: string;
}

export default function Projects() {
  const { t } = useLanguage();

  const projects: Project[] = [
    {
      title: "Multimodal AI Research",
      description: "Leading research on multimodal foundation models at OpenAI. Focusing on reasoning capabilities across text, image, and audio modalities.",
      tags: ["AI", "Research", "Multimodal"],
      links: [],
      year: "2024 - Present"
    },
    {
      title: "Instagram Feed & Stories ML",
      description: "Led the machine learning team responsible for ranking and personalization of Instagram Feed and Stories. Improved engagement metrics significantly through advanced recommendation architectures.",
      tags: ["Machine Learning", "Recommendation Systems", "Leadership"],
      links: [],
      year: "2021 - 2024"
    },
    {
      title: "Threads ML Infrastructure",
      description: "Built the initial ML infrastructure and ranking models for Threads from 0 to 1. Scaled the system to handle millions of concurrent users during launch.",
      tags: ["Infrastructure", "0 to 1", "Scalability"],
      links: [],
      year: "2023"
    },
    {
      title: "Elenion Technologies",
      description: "Co-founded a semiconductor chip design startup based on PhD research. Commercialized silicon photonics technology. Acquired by Nokia.",
      tags: ["Startup", "Semiconductors", "Silicon Photonics"],
      links: [
        { label: "Acquisition News", url: "#", icon: ExternalLink }
      ],
      year: "2014 - 2020"
    },
    {
      title: "Life in Weeks",
      description: "A visualization of my life in weeks. A reminder that life is short and every week counts.",
      tags: ["Visualization", "Personal"],
      links: [
        { label: "View Project", url: "/weeks", icon: ExternalLink }
      ],
      year: "2020"
    }
  ];

  return (
    <Layout>
      <div className="container max-w-4xl py-10">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">{t.projects.title}</h1>
          <p className="text-muted-foreground text-lg">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className="group relative grid grid-cols-1 md:grid-cols-4 gap-6 p-6 -mx-6 rounded-xl hover:bg-muted/50 transition-colors">
              <div className="md:col-span-1">
                <span className="text-sm text-muted-foreground font-mono">{project.year}</span>
              </div>
              
              <div className="md:col-span-3 space-y-4">
                <div>
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary-foreground hover:bg-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                {project.links.length > 0 && (
                  <div className="flex gap-4 pt-2">
                    {project.links.map((link, i) => (
                      <a 
                        key={i} 
                        href={link.url}
                        className="inline-flex items-center gap-1 text-sm font-medium highlight-link px-0.5 hover:text-foreground"
                      >
                        {link.icon && <link.icon className="h-3.5 w-3.5" />}
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
