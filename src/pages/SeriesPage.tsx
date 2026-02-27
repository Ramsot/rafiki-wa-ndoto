import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { usePortfolio } from "@/context/PortfolioContext";
import { FilmstripGallery } from "@/components/gallery/FilmstripGallery";
import { GallerySkeleton } from "@/components/gallery/GallerySkeleton";
import { SEO } from "@/components/seo/SEO";
import NotFound from "./NotFound";

export default function SeriesPage() {
  const { slug } = useParams<{ slug: string }>();
  const { getSeriesBySlug, photographer, loading, language } = usePortfolio();

  const t = {
    en: {
      vision: "Our Vision",
      goals: "Our Goals",
      impact: "Current Impact",
      gallery: "Gallery"
    },
    sw: {
      vision: "Maono Yetu",
      goals: "Malengo Yetu",
      impact: "Matokeo ya Sasa",
      gallery: "Picha"
    }
  };

  const content = t[language];
  const series = slug ? getSeriesBySlug(slug) : null;

  const seoTitle = series
    ? `${series.title} - ${photographer?.name || "Portrait Photographer"}`
    : photographer?.name || "Portrait Photographer";

  const seoDescription =
    series?.description ||
    `${series?.title || "Photography"} series by ${photographer?.name || "professional photographer"}`;

  const structuredData = series
    ? {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: series.title,
        description: series.description,
        image: series.images.map((img) => ({
          "@type": "ImageObject",
          url: img.src,
          caption: img.caption,
        })),
      }
    : undefined;

  // Set page title and preload critical resources
  useEffect(() => {
    if (series) {
      document.title = seoTitle;
    }

    // Preconnect to image CDN for faster loading
    const preconnectLink = document.createElement("link");
    preconnectLink.rel = "preconnect";
    preconnectLink.href = "https://images.unsplash.com";

    if (!document.querySelector(`link[href="${preconnectLink.href}"]`)) {
      document.head.appendChild(preconnectLink);
    }
  }, [series, seoTitle]);

  if (loading) {
    return (
      <Layout>
        <SEO title="Loading..." description="Loading series" />
        <div className="h-full flex items-center justify-center">
          <GallerySkeleton />
        </div>
      </Layout>
    );
  }

  if (!series) {
    return <NotFound />;
  }

  return (
    <Layout fullPage>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={series.images[0]?.src}
        type="article"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[50vh] flex items-center justify-center text-center px-4 overflow-hidden mb-8">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: series.coverImage || series.images[0]?.src ? `url(${series.coverImage || series.images[0]?.src})` : undefined,
            backgroundColor: '#1a1a1a', // Fallback color
            filter: 'brightness(0.3)'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto space-y-4 animate-fade-in text-white">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{series.title}</h1>
          <p className="text-xl md:text-2xl font-light text-gray-200">{series.description}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        {/* Long Description */}
        {series.longDescription && (
          <section className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">{content.vision}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {series.longDescription}
            </p>
          </section>
        )}

        {/* Goals & Impact */}
        {(series.goals || series.impact) && (
          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            {series.goals && (
              <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                  🎯 {content.goals}
                </h3>
                <ul className="space-y-3">
                  {series.goals.map((goal, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {series.impact && (
              <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-600">
                  🌟 {content.impact}
                </h3>
                <ul className="space-y-3">
                  {series.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Gallery */}
        <section>
          <h2 className="text-2xl font-bold mb-6 text-center">{content.gallery}</h2>
          <FilmstripGallery images={series.images} />
        </section>
      </div>
    </Layout>
  );
}
