import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Marquee } from "@/components/Marquee";
import { FeaturedListings } from "@/components/FeaturedListings";
import { Conviction } from "@/components/Conviction";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { LeadSection } from "@/components/LeadSection";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Marquee />
        <FeaturedListings />
        <Conviction />
        <About />
        <Testimonials />
        <LeadSection />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
