import LandingSequence from "@/components/sections/LandingSequence";
import MiniAbout from "@/components/sections/MiniAbout";
import HorizontalScroll from "@/components/sections/HorizontalScroll";
import GDGSection from "@/components/sections/GDGSection";
import MySessions from "@/components/sections/MySessions";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full overflow-hidden">
      <LandingSequence />
      <MiniAbout />
      <HorizontalScroll />
      <GDGSection />
      <MySessions />
      <Footer />
    </main>
  );
}
