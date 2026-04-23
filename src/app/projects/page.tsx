import ProjectStack from "@/components/sections/projects/ProjectStack";
import ContributionsGrid from "@/components/sections/projects/ContributionsGrid";
import Footer from "@/components/layout/Footer";

export default function ProjectsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full bg-background overflow-clip">
      <ProjectStack />
      <ContributionsGrid />
      <Footer />
    </main>
  );
}
