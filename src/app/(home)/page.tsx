import MetaHead from "@/components/seo/meta-head";
import HeroSection from "./components/Hero";
import PaperShelf from "./components/PaperShelf";
import WorkExperienceSection from "./components/WorkExperience";

export default function Home() {
    return <div>
        <MetaHead />
        <HeroSection />
        <WorkExperienceSection />
        <PaperShelf />
    </div>;
}