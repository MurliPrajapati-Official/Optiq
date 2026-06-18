import Hero from "../components/Hero";
import Timeline from "../components/Timeline";
import DigitalMap from "../components/DigitalMap";
import ActivityFeed from "../components/ActivityFeed";
import TrustLedger from "../components/TrustLedger";
import IndustryExplorer from "../components/IndustryExplorer";
import FinalCTA from "../components/FinalCTA";

export default function Home() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-stretch mt-8 mb-32">
        <div className="lg:col-span-7 flex flex-col min-h-[500px]">
          <Hero />
          <DigitalMap />
        </div>
        <div className="lg:col-span-5 flex flex-col pt-4 lg:pt-0 h-full">
          <TrustLedger />
          <ActivityFeed />
        </div>
      </div>
      <Timeline />
      <IndustryExplorer />
      <FinalCTA />
    </div>
  );
}
