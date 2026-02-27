import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Heart, CreditCard, Landmark, FileText } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

export default function Donate() {
  const { language } = usePortfolio();

  const t = {
    en: {
      title: "Make a Difference Today",
      subtitle: "Your contribution directly impacts the lives of orphaned children.",
      onlineDonation: "Online Donation",
      onlineDesc: "Securely donate via credit card or mobile money.",
      donateBtn: "Donate Online",
      bankTransfer: "Bank Transfer",
      whyDonate: "Why Donate?",
      whyDonateDesc: "100% of your donation goes directly to supporting the children. We maintain complete transparency with monthly impact reports sent to all donors.",
      transparency: "Transparency & Accountability",
      transparencyDesc: "We believe in complete openness. Every shilling is tracked and reported.",
      reports: ["Monthly Financial Reports", "Impact Assessment", "Donor Updates"]
    },
    sw: {
      title: "Fanya Tofauti Leo",
      subtitle: "Mchango wako unaathiri moja kwa moja maisha ya watoto yatima.",
      onlineDonation: "Changia Mtandaoni",
      onlineDesc: "Changia kwa usalama kupitia kadi ya benki au simu ya mkononi.",
      donateBtn: "Changia Sasa",
      bankTransfer: "Uhamisho wa Benki",
      whyDonate: "Kwa Nini Uchangie?",
      whyDonateDesc: "100% ya mchango wako huenda moja kwa moja kusaidia watoto. Tunadumisha uwazi kamili na ripoti za kila mwezi zinazotumwa kwa wafadhili wote.",
      transparency: "Uwazi na Uwajibikaji",
      transparencyDesc: "Tunaamini katika uwazi kamili. Kila shilingi inafuatiliwa na kutolewa taarifa.",
      reports: ["Ripoti za Fedha za Kila Mwezi", "Tathmini ya Matokeo", "Taarifa kwa Wafadhili"]
    }
  };

  const content = t[language];

  return (
    <Layout fullPage>
      <SEO 
        title={`Donate - RAFIKI WA NDOTO`}
        description="Support orphans by donating to education, healthcare, and mentorship programs."
      />
      <div className="max-w-4xl mx-auto py-20 px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">{content.title}</h1>
          <p className="text-xl text-muted-foreground">
            {content.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 border rounded-2xl bg-card shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <CreditCard className="mr-3 h-6 w-6 text-primary" /> 
              {content.onlineDonation}
            </h2>
            <p className="text-muted-foreground mb-6">
              {content.onlineDesc}
            </p>
            <Button className="w-full text-lg h-12">{content.donateBtn}</Button>
          </div>

          <div className="p-8 border rounded-2xl bg-card shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Landmark className="mr-3 h-6 w-6 text-primary" /> 
              {content.bankTransfer}
            </h2>
            <div className="space-y-2 text-muted-foreground">
              <p><strong>Bank Name:</strong> Rafiki Bank</p>
              <p><strong>Account Name:</strong> RAFIKI WA NDOTO</p>
              <p><strong>Account Number:</strong> 1234567890</p>
              <p><strong>Swift Code:</strong> RAFIKITZ</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-primary/5 rounded-2xl p-8">
            <Heart className="h-10 w-10 text-primary mb-4" />
            <h2 className="text-2xl font-bold mb-4">{content.whyDonate}</h2>
            <p className="text-muted-foreground">
              {content.whyDonateDesc}
            </p>
          </div>

          <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
            <FileText className="h-10 w-10 text-green-600 mb-4" />
            <h2 className="text-2xl font-bold mb-4">{content.transparency}</h2>
            <p className="text-muted-foreground mb-4">
              {content.transparencyDesc}
            </p>
            <ul className="space-y-2">
              {content.reports.map((report, i) => (
                <li key={i} className="flex items-center text-sm text-green-800">
                  <span className="mr-2">•</span> {report}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
