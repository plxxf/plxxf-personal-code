import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Photos() {
  const { t } = useLanguage();

  // Placeholder photos
  const photos = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    src: `/images/photo-${i + 1}.jpg`, // In a real app, these would be real paths
    alt: `Photography portfolio image ${i + 1}`,
    aspect: i % 3 === 0 ? "aspect-[4/3]" : i % 3 === 1 ? "aspect-[3/4]" : "aspect-square"
  }));

  return (
    <Layout>
      <div className="container max-w-6xl py-10">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">{t.photos.title}</h1>
          <p className="text-muted-foreground">
            {t.photos.subtitle}
          </p>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((photo) => (
            <div key={photo.id} className="break-inside-avoid group relative overflow-hidden rounded-md bg-muted">
              {/* Placeholder for actual image */}
              <div className={`w-full ${photo.aspect} bg-muted flex items-center justify-center text-muted-foreground relative`}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="sr-only">{photo.alt}</span>
                {/* Visual placeholder pattern */}
                <div className="w-full h-full opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
