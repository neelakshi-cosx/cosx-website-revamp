import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustMarquee from "@/components/TrustMarquee";
import DeliverSection from "@/components/DeliverSection";
import WorkSection from "@/components/WorkSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ClosingSection from "@/components/ClosingSection";
import ScrollReveal from "@/components/ScrollReveal";

const SITE_URL = "https://cosx.ai";

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "CosX",
  url: SITE_URL,
  logo: `${SITE_URL}/Black.png`,
  description:
    "We embed AI engineers into your business to build production-grade agents, workflows, and platforms that compound operational advantage.",
  sameAs: ["https://www.linkedin.com/company/cosx-ai/"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "CosX",
  description: "AI for Business Operations",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <ScrollReveal />
      <div className="fixed inset-0 pointer-events-none z-0 bg-bloom" />
      <Nav />
      <div className="relative z-10 max-w-[1320px] mx-auto px-10 max-[920px]:px-5">
        <Hero />
        <TrustMarquee />
        <DeliverSection />
        <WorkSection />
        <TestimonialsSection />
      </div>
      <ClosingSection />
    </>
  );
}
