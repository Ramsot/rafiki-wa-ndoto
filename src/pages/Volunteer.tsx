import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Mail, Phone, Calendar, Clock, BookOpen, Stethoscope } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Volunteer() {
  const { language } = usePortfolio();

  const t = {
    en: {
      title: "Become a Friend",
      subtitle: "Share your time, skills, and heart with children who need a friend.",
      whyVolunteer: "Why Volunteer?",
      categories: [
        {
          title: "Mentorship",
          desc: "Guide a child through life challenges and career choices.",
          icon: <Users className="h-6 w-6" />
        },
        {
          title: "Skills Training",
          desc: "Teach computer skills, arts, music, or vocational skills.",
          icon: <BookOpen className="h-6 w-6" />
        },
        {
          title: "Professional Services",
          desc: "Medical checkups, counseling, or legal advice.",
          icon: <Stethoscope className="h-6 w-6" />
        },
        {
          title: "Time & Community",
          desc: "Spend time playing, reading, or organizing events.",
          icon: <Clock className="h-6 w-6" />
        }
      ],
      application: "Volunteer Application",
      form: {
        name: "Full Name",
        email: "Email",
        phone: "Phone",
        availability: "Availability",
        submit: "Submit Application"
      }
    },
    sw: {
      title: "Kuwa Rafiki",
      subtitle: "Shiriki muda wako, ujuzi, na moyo wako na watoto wanaohitaji rafiki.",
      whyVolunteer: "Kwa Nini Ujitolee?",
      categories: [
        {
          title: "Malezi na Ushauri",
          desc: "Muongoze mtoto kupitia changamoto za maisha na chaguzi za kazi.",
          icon: <Users className="h-6 w-6" />
        },
        {
          title: "Mafunzo ya Ujuzi",
          desc: "Fundisha kompyuta, sanaa, muziki, au ufundi stadi.",
          icon: <BookOpen className="h-6 w-6" />
        },
        {
          title: "Huduma za Kitaalam",
          desc: "Uchunguzi wa afya, ushauri nasaha, au ushauri wa kisheria.",
          icon: <Stethoscope className="h-6 w-6" />
        },
        {
          title: "Muda na Jamii",
          desc: "Tumia muda kucheza, kusoma, au kuandaa matukio.",
          icon: <Clock className="h-6 w-6" />
        }
      ],
      application: "Fomu ya Kujitolea",
      form: {
        name: "Jina Kamili",
        email: "Barua Pepe",
        phone: "Simu",
        availability: "Upatikanaji",
        submit: "Tuma Maombi"
      }
    }
  };

  const content = t[language];

  return (
    <Layout fullPage>
      <SEO 
        title={`Volunteer - RAFIKI WA NDOTO`}
        description="Join us as a volunteer to support orphans through mentorship, education, and skills."
      />
      <div className="max-w-4xl mx-auto py-20 px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">{content.title}</h1>
          <p className="text-xl text-muted-foreground">
            {content.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="text-2xl font-bold flex items-center">
              <Users className="mr-3 h-6 w-6 text-primary" /> 
              {content.whyVolunteer}
            </h2>
            <div className="space-y-4">
              {content.categories.map((cat, i) => (
                <div key={i} className="p-4 bg-muted/30 rounded-lg flex gap-4">
                  <div className="text-primary mt-1">{cat.icon}</div>
                  <div>
                    <h3 className="font-bold mb-1">{cat.title}</h3>
                    <p className="text-sm text-muted-foreground">{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">{content.application}</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">{content.form.name}</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="John Doe" className="pl-10" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">{content.form.email}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="email" placeholder="john@example.com" className="pl-10" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">{content.form.phone}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input type="tel" placeholder="+1234567890" className="pl-10" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">{content.form.availability}</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Weekends, Evenings, etc." className="pl-10" />
                </div>
              </div>

              <div className="pt-4">
                <Button className="w-full text-lg h-12">{content.form.submit}</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
