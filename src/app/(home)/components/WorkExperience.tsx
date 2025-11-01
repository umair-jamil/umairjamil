import { ExperienceCard } from "@/components/ExperienceCard";
import { workExperiences } from "@/utils/work-experiences";

export default function WorkExperienceSection() {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-12 space-y-12">
                <section className="animate-fade-in-up">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">
                        Work Experience
                    </h2>
                    <div className="space-y-4">
                        {workExperiences.reverse().map((exp, i) => (
                            <ExperienceCard key={i} index={i} exp={exp} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}