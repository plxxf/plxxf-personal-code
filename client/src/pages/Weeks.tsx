import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Weeks() {
  const { t } = useLanguage();
  const totalWeeks = 90 * 52; // Assuming 90 years
  const currentAge = 30; // Example age
  const weeksLived = currentAge * 52;
  
  // Generate weeks data
  const weeks = Array.from({ length: totalWeeks }).map((_, i) => ({
    id: i,
    lived: i < weeksLived,
    year: Math.floor(i / 52),
    weekOfYear: i % 52
  }));

  return (
    <Layout>
      <div className="container max-w-5xl py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-4">{t.weeks.title}</h1>
          <p className="text-muted-foreground max-w-2xl">
            {t.weeks.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-4 bg-card rounded-xl border shadow-sm justify-center sm:justify-start">
          {weeks.map((week) => (
            <div 
              key={week.id}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-[1px] ${
                week.lived 
                  ? "bg-primary opacity-80" 
                  : "bg-muted hover:bg-muted-foreground/20"
              } transition-colors duration-300`}
              title={`Year ${week.year}, Week ${week.weekOfYear + 1}`}
            />
          ))}
        </div>
        
        <div className="mt-8 flex gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-[1px]" />
            <span>{t.weeks.lived}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-muted rounded-[1px]" />
            <span>{t.weeks.remaining}</span>
          </div>
        </div>
      </div>
    </Layout>
  );
}
