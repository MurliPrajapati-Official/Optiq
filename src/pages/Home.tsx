import Hero from "../components/Hero";
import Timeline from "../components/Timeline";
import DigitalMap from "../components/DigitalMap";
import TrustLedger from "../components/TrustLedger";
import IndustryExplorer from "../components/IndustryExplorer";
import WhyChoose from "../components/WhyChoose";
import Faq from "../components/Faq";
import FinalCTA from "../components/FinalCTA";
import AnimatedContent from "../components/AnimatedContent";
import TrustedBy from "../components/TrustedBy";
import BookCallWidget from "../components/BookCallWidget";

export default function Home() {
  return (
    <div id="home-page-container" className="w-full mx-auto px-6 sm:px-8 md:px-24 pb-20 relative overflow-x-hidden">
      <div id="section-hero" className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-stretch mt-4 md:mt-8 mb-16 md:mb-32 relative z-10">
        <AnimatedContent distance={150} direction="horizontal" reverse={true} duration={0.8} delay={0.1} className="lg:col-span-7 flex flex-col min-h-[500px]">
          <Hero />
          <DigitalMap />
        </AnimatedContent>
        <div className="lg:col-span-5 pt-4 lg:pt-0 h-full">
          <AnimatedContent distance={150} direction="horizontal" duration={0.8} delay={0.1} className="h-full flex flex-col">
            <TrustLedger />
          </AnimatedContent>
        </div>
      </div>

      <div id="section-trusted-by" className="relative z-10">
        <TrustedBy />
      </div>

      <div id="section-timeline" className="relative z-10">
        <Timeline />
      </div>

      <div id="section-explorer" className="relative z-10">
        <IndustryExplorer />
      </div>

      <div id="section-why-choose" className="relative z-10">
        <WhyChoose />
      </div>

      <div id="section-faq" className="relative z-10">
        <Faq />
      </div>

      <div id="section-booking-call" className="relative z-10">
        <BookCallWidget />
      </div>

      <div id="section-cta" className="relative z-10">
        <FinalCTA />
      </div>
    </div>
  );
}

