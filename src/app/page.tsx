import { Clients } from "@/components/Clients";
import { SiteNav } from "@/components/SiteNav";
import { ContactRail } from "@/components/ContactRail";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { SpareParts } from "@/components/SpareParts";
import { About } from "@/components/About";
import { ShopBanner } from "@/components/ShopBanner";
import { ServicePartner } from "@/components/ServicePartner";
import { WhyUs } from "@/components/WhyUs";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <ContactRail />
      <main>
        <Hero />
        <Services />
        <Clients />
        <SpareParts />
        <About />
        <ShopBanner />
        <ServicePartner />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
