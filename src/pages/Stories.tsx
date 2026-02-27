import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Star, TrendingUp, BookOpen, Smile } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

interface Story {
  id: string;
  name: string;
  age: number;
  dream: string;
  story: string;
  progress: string;
  image: string;
  needs: string[];
}

export default function Stories() {
  const { language } = usePortfolio();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  const t = {
    en: {
      title: "Children's Stories",
      subtitle: "Meet the dreamers. Every child has a unique story and a bright future.",
      age: "Age",
      dream: "Dream",
      progress: "Recent Progress",
      support: "Support",
      journey: "The Dream Journey",
      journeyDesc: "How we support a child from vulnerability to independence.",
      steps: [
        { title: "Identification", desc: "We identify vulnerable children in need.", icon: <Smile className="h-6 w-6" /> },
        { title: "Holistic Support", desc: "Providing education, health, and mentorship.", icon: <Heart className="h-6 w-6" /> },
        { title: "Growth & Skills", desc: "Developing talents and life skills.", icon: <BookOpen className="h-6 w-6" /> },
        { title: "Independence", desc: "Achieving their dreams and giving back.", icon: <TrendingUp className="h-6 w-6" /> }
      ]
    },
    sw: {
      title: "Hadithi za Watoto",
      subtitle: "Kutana na wenye ndoto. Kila mtoto ana hadithi ya kipekee na mustakabali angavu.",
      age: "Umri",
      dream: "Ndoto",
      progress: "Maendeleo ya Hivi Karibuni",
      support: "Msaidie",
      journey: "Safari ya Ndoto",
      journeyDesc: "Jinsi tunavyomsaidia mtoto kutoka kwenye mazingira magumu hadi kujitegemea.",
      steps: [
        { title: "Utambuzi", desc: "Tunatambua watoto walio katika mazingira magumu.", icon: <Smile className="h-6 w-6" /> },
        { title: "Msaada wa Jumla", desc: "Kutoa elimu, afya, na malezi.", icon: <Heart className="h-6 w-6" /> },
        { title: "Ukuaji na Ujuzi", desc: "Kuendeleza vipaji na ujuzi wa maisha.", icon: <BookOpen className="h-6 w-6" /> },
        { title: "Kujitegemea", desc: "Kutimiza ndoto zao na kurudisha kwa jamii.", icon: <TrendingUp className="h-6 w-6" /> }
      ]
    }
  };

  const content = t[language];

  useEffect(() => {
    fetch("/data/stories.json")
      .then((res) => res.json())
      .then((data) => {
        setStories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading stories:", err);
        setLoading(false);
      });
  }, []);

  return (
    <Layout fullPage>
      <SEO 
        title={`Stories - RAFIKI WA NDOTO`}
        description="Read the inspiring stories of the children we support and see their progress."
      />
      <div className="max-w-6xl mx-auto py-20 px-4">
        {/* Dream Journey Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{content.journey}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {content.journeyDesc}
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {content.steps.map((step, i) => (
              <div key={i} className="text-center p-6 bg-muted/20 rounded-xl border border-border/50">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">{content.title}</h1>
          <p className="text-xl text-muted-foreground">
            {content.subtitle}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center">
            <div className="animate-pulse">Loading stories...</div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story) => (
              <div key={story.id} className="bg-card border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold shadow-sm">
                    {content.age}: {story.age}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{story.name}</h2>
                    <div className="flex items-center text-primary font-medium">
                      <Star className="h-4 w-4 mr-1 fill-current" />
                      {content.dream}: {story.dream}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {story.story}
                  </p>
                  
                  <div className="bg-muted/50 p-3 rounded-lg text-sm">
                    <span className="font-semibold block mb-1">{content.progress}:</span>
                    {story.progress}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {story.needs.map((need, i) => (
                      <span key={i} className="text-xs bg-secondary px-2 py-1 rounded-md text-secondary-foreground">
                        {need}
                      </span>
                    ))}
                  </div>

                  <Link to="/donate" className="block mt-4">
                    <Button className="w-full">
                      <Heart className="mr-2 h-4 w-4" /> {content.support} {story.name}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
