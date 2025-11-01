import HeroSection from "./components/Hero";
import PaperShelf from "./components/PaperShelf";
import WorkExperienceSection from "./components/WorkExperience";

export default function Home() {
    return <div>
        <HeroSection />
        <WorkExperienceSection />
        <PaperShelf />
    </div>;
}