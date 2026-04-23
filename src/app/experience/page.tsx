import ExperienceTimeline from "@/components/sections/experience/ExperienceTimeline";
import AchievementsGrid from "@/components/sections/experience/AchievementsGrid";
import Footer from "@/components/layout/Footer";

export default function ExperiencePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full overflow-hidden bg-background">
      <ExperienceTimeline />
      <AchievementsGrid />
      <Footer />
    </main>
  );
}
