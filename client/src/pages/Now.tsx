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

export default function Now() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="container max-w-3xl py-10">
        <h1 className="text-4xl font-bold mb-8">{t.now.title}</h1>
        
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          <p className="text-lg text-muted-foreground italic">
            {t.now.updated}
          </p>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">{t.now.working}</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Building multimodal reasoning capabilities at OpenAI.</li>
              <li>Exploring the intersection of reinforcement learning and language models.</li>
              <li>Writing a series of essays on "Software Engineering for AI Researchers".</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">{t.now.reading}</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><em>The Beginning of Infinity</em> by David Deutsch (re-reading)</li>
              <li><em>Scale</em> by Geoffrey West</li>
              <li>Various papers on state-space models and efficient transformers.</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">{t.now.learning}</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Brazilian Jiu-Jitsu (Blue belt journey)</li>
              <li>Cello suites (Bach No. 1)</li>
              <li>Rust for systems programming</li>
            </ul>
          </section>
          
          <hr className="my-8 border-border" />
          
          <p className="text-sm text-muted-foreground">
            <Trans 
              i18nKey={t.now.footer}
              components={[
                <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="highlight-link px-0.5 text-foreground">now page</a>
              ]}
            />
          </p>
        </div>
      </div>
    </Layout>
  );
}
