import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import React from "react";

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

export default function Home() {
  const { t } = useLanguage();

  const HighlightLink = ({ children }: { children?: React.ReactNode }) => (
    <a href="#" className="highlight-link px-0.5 font-medium">{children}</a>
  );

  return (
    <Layout>
      <div className="container max-w-5xl py-10 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left Column: Photo */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="sticky top-24">
              <div className="aspect-square overflow-hidden rounded-sm bg-muted grayscale">
                <img 
                  src="/images/profile.jpg" 
                  alt="Zhihan Liu" 
                  className="h-full w-full object-cover transition-all duration-500 hover:grayscale-0 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="md:col-span-8 lg:col-span-9 space-y-8">
            <section className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                {t.home.greeting}
              </h1>
              <h2 className="text-xl text-muted-foreground">
                {t.home.intro}
              </h2>
              
              <div className="prose prose-neutral dark:prose-invert max-w-none pt-4">
                <p className="leading-7">
                  <Trans 
                    i18nKey={t.home.p1} 
                    components={[
                      <HighlightLink />, // OpenAI
                      <HighlightLink />, // Instagram
                      <HighlightLink />, // Threads
                      <HighlightLink />, // Meta GenAI
                      <HighlightLink />, // SageMaker
                      <HighlightLink />, // Kendra
                    ]} 
                  />
                </p>
                <p className="leading-7 mt-4">
                  <Trans 
                    i18nKey={t.home.p2} 
                    components={[
                      <HighlightLink />, // Elenion
                      <HighlightLink />, // 80+ papers
                    ]} 
                  />
                </p>
                <p className="leading-7 mt-4">
                  <Trans 
                    i18nKey={t.home.p3} 
                    components={[
                      <HighlightLink />, // read
                      <HighlightLink />, // photos
                    ]} 
                  />
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
