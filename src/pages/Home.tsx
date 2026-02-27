import { Layout } from "@/components/layout/Layout";
import { usePortfolio } from "@/context/PortfolioContext";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Users, BookOpen, Star } from "lucide-react";

export default function Home() {
  const { photographer, loading, language } = usePortfolio();

  const content = {
    en: {
      title: "Every Child Has a Dream",
      subtitle: "What they need is a friend to walk with them. Join us in transforming lives through education, healthcare, and mentorship.",
      donate: "Donate Now",
      volunteer: "Become a Volunteer",
      impactTitle: "Our Impact Areas",
      impactDesc: "We focus on holistic support to ensure every child has the opportunity to thrive.",
      education: "Education Support",
      educationDesc: "Providing scholarships, school supplies, and learning resources to ensure access to quality education.",
      healthcare: "Healthcare Access",
      healthcareDesc: "Ensuring physical and mental well-being through medical checkups, health insurance, and nutrition.",
      mentorship: "Mentorship",
      mentorshipDesc: "Connecting children with role models who guide them in life skills, career choices, and personal growth.",
      learnMore: "Learn more",
      bridgingGap: "Bridging the Gap",
      problem: "Many orphans lack access to consistent support systems that nurture their dreams. At the same time, willing donors face challenges with transparency and connection.",
      solution: "RAFIKI WA NDOTO bridges this gap by providing a transparent platform where you can see the direct impact of your support.",
      readStory: "Read Our Story"
    },
    sw: {
      title: "Kila Mtoto Ana Ndoto",
      subtitle: "Anachohitaji ni rafiki wa kusimama naye. Ungana nasi kubadilisha maisha kupitia elimu, afya, na malezi.",
      donate: "Changia Sasa",
      volunteer: "Jitolee",
      impactTitle: "Maeneo Yetu ya Kipaumbele",
      impactDesc: "Tunajikita katika msaada wa jumla kuhakikisha kila mtoto anapata fursa ya kustawi.",
      education: "Msaada wa Elimu",
      educationDesc: "Kutoa ufadhili wa masomo, vifaa vya shule, na nyenzo za kujifunzia ili kuhakikisha upatikanaji wa elimu bora.",
      healthcare: "Huduma za Afya",
      healthcareDesc: "Kuhakikisha ustawi wa kimwili na kiakili kupitia uchunguzi wa afya, bima ya afya, na lishe bora.",
      mentorship: "Malezi na Ushauri",
      mentorshipDesc: "Kuunganisha watoto na walezi wanaowaongoza katika ujuzi wa maisha, chaguzi za kazi, na ukuaji binafsi.",
      learnMore: "Jifunze zaidi",
      bridgingGap: "Kuziba Pengo",
      problem: "Yatima wengi wanakosa mifumo endelevu ya kuendeleza ndoto zao. Wakati huo huo, wafadhili wanakumbana na changamoto za uwazi na uaminifu.",
      solution: "RAFIKI WA NDOTO inaziba pengo hili kwa kutoa jukwaa la wazi ambapo unaweza kuona matokeo ya moja kwa moja ya msaada wako.",
      readStory: "Soma Hadithi Yetu"
    }
  };

  const t = content[language];

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-pulse">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout fullPage>
      <SEO 
        title="RAFIKI WA NDOTO - Friend of Dreams" 
        description="Supporting orphans to achieve their dreams through education, healthcare, and mentorship."
      />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center px-4 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
            filter: 'brightness(0.4)'
          }}
        />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6 animate-fade-in text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-200 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link to="/donate">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[200px] h-12 text-lg">
                <Heart className="mr-2 h-5 w-5" /> {t.donate}
              </Button>
            </Link>
            <Link to="/volunteer">
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white min-w-[200px] h-12 text-lg">
                <Users className="mr-2 h-5 w-5" /> {t.volunteer}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Areas Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.impactTitle}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.impactDesc}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.education}</h3>
              <p className="text-muted-foreground mb-4">
                {t.educationDesc}
              </p>
              <Link to="/series/education" className="text-primary font-medium hover:underline inline-flex items-center">
                {t.learnMore} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.healthcare}</h3>
              <p className="text-muted-foreground mb-4">
                {t.healthcareDesc}
              </p>
              <Link to="/series/healthcare" className="text-primary font-medium hover:underline inline-flex items-center">
                {t.learnMore} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.mentorship}</h3>
              <p className="text-muted-foreground mb-4">
                {t.mentorshipDesc}
              </p>
              <Link to="/series/mentorship" className="text-primary font-medium hover:underline inline-flex items-center">
                {t.learnMore} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Children playing" 
              className="rounded-2xl shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">{t.bridgingGap}</h2>
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">
                {t.problem}
              </p>
              <p className="text-lg text-muted-foreground">
                <strong className="text-foreground">RAFIKI WA NDOTO</strong> {language === 'en' ? 'bridges this gap by providing a transparent platform where you can see the direct impact of your support.' : 'inaziba pengo hili kwa kutoa jukwaa la wazi ambapo unaweza kuona matokeo ya moja kwa moja ya msaada wako.'}
              </p>
            </div>
            <Link to="/about">
              <Button variant="outline" className="mt-4">
                {t.readStory}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
