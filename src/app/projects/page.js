import ProjectsExplorer from "@/components/sections/ProjectsExplorer/ProjectsExplorer";
import QuestionSection from "@/components/sections/QuestionSection/QuestionSection";
import HeroSection from "@/components/ui/HeroSection/HeroSection";
import Line from "@/components/ui/Line/Line";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects in Ahmedabad | Vincitore Group",
  description:
    "Browse 2, 3 & 4 BHK flats, 5 BHK bungalows, shops and showrooms by Vincitore Group in Hathijan, Vastral, New Vatva, Hanspura and Raipur, Ahmedabad.",
  path: "/projects",
  image: "/projects/vincitore-sky/VincitoreSky-2.jpeg",
});

export default function ProjectsPage() {
  return (
    <main>
      <HeroSection
        title={["Crafting Dreams,", "Defining Lifestyles"]}
        decription={[
          "At Vincitore, we don’t just build structures,",
          "we create timeless spaces where elegance meets trust.",
        ]}
        image="/images/craftsmanship.png"
      />
      <ProjectsExplorer />
      <Line />
      <QuestionSection />
    </main>
  );
}
