import { PhotographerProfile } from '@/types/photographer';
import { Mail, Phone } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';

interface AboutPageLayoutProps {
  photographer: PhotographerProfile;
}

export function AboutPageLayout({ photographer }: AboutPageLayoutProps) {
  const { language } = usePortfolio();

  const t = {
    en: {
      coreConcept: "Core Concept",
      problemStatement: "Problem Statement",
      ourSolution: "Our Solution",
      currentFocus: "Current Focus",
      selectClients: "Impact Areas & Partners",
      getInTouch: "Get in Touch",
      available: "Available for partnerships, donations, and volunteer opportunities."
    },
    sw: {
      coreConcept: "Falsafa ya Mradi",
      problemStatement: "Tatizo Lililolengwa",
      ourSolution: "Suluhisho Letu",
      currentFocus: "Lengo Kuu",
      selectClients: "Maeneo ya Athari & Washirika",
      getInTouch: "Wasiliana Nasi",
      available: "Tunapatikana kwa ushirikiano, michango, na fursa za kujitolea."
    }
  };

  const content = t[language];

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-[1200px]">
        {/* Two-Column Grid: 60% content, 40% portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
          {/* Left Column - Biography & Content (60% = 3/5) */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="space-y-8 sm:space-y-12">
            {/* Philosophy Section */}
            <section>
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                {content.coreConcept}
              </h2>
              <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700">
                {photographer.biography.philosophy}
              </p>
            </section>

            {/* Background Section */}
            <section>
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                {content.problemStatement}
              </h2>
              <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700">
                {photographer.biography.background}
              </p>
            </section>

            {/* Experience Section */}
            <section>
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                {content.ourSolution}
              </h2>
              <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700">
                {photographer.biography.experience}
              </p>
            </section>

            {/* Current Focus Section */}
            <section>
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                {content.currentFocus}
              </h2>
              <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700">
                {photographer.biography.currentFocus}
              </p>
            </section>

            {/* Client List Section */}
            <section>
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-6 sm:mb-8">
                {content.selectClients}
              </h2>
              <div className="space-y-6 sm:space-y-8">
                {photographer.clients.map((clientCategory, index) => (
                  <div key={index}>
                    <h3 className="text-base sm:text-lg lg:text-[1.375rem] leading-tight font-semibold text-foreground mb-3 sm:mb-4">
                      {clientCategory.category}
                    </h3>
                    <ul className="space-y-2">
                      {clientCategory.clients.map((client, clientIndex) => (
                        <li
                          key={clientIndex}
                          className="text-sm sm:text-base lg:text-[1.0625rem] leading-snug text-gray-700 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-gray-400"
                        >
                          {client}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
            </div>

            {/* Contact Information Section */}
            <section className="border-t border-gray-200 pt-6 sm:pt-8 mt-auto">
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                {content.getInTouch}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                  <a
                    href={`mailto:${photographer.contact.email}`}
                    className="text-sm sm:text-base lg:text-[1.0625rem] leading-snug text-gray-700 hover:text-foreground transition-colors"
                  >
                    {photographer.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                  <a
                    href={`tel:${photographer.contact.phone}`}
                    className="text-sm sm:text-base lg:text-[1.0625rem] leading-snug text-gray-700 hover:text-foreground transition-colors"
                  >
                    {photographer.contact.phone}
                  </a>
                </div>
              </div>
              <p className="mt-4 sm:mt-6 text-xs sm:text-sm lg:text-[0.9375rem] leading-relaxed text-gray-500">
                {content.available}
              </p>
            </section>
          </div>

          {/* Right Column - Professional Portrait (40% = 2/5) */}
          <div className="lg:col-span-2">
            <img
              src={photographer.portraitImage.src}
              alt={photographer.portraitImage.alt}
              className="w-full h-auto rounded-sm shadow-sm"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
