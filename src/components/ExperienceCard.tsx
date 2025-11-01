import { WorkExperience } from "@/utils/types";
import Image from "next/image";

const SkillBadge = ({ label }: { label: string }) => (
    <span className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 text-xs sm:text-sm rounded-full font-medium hover:bg-gray-200 transition-all duration-200 transform hover:scale-105">
        {label}
    </span>
);



export const ExperienceCard = ({ exp, index }: { exp: WorkExperience, index: number }) => (
    <div className="relative flex animate-slide-in-left">
        <div className="flex flex-col items-center mr-4 sm:mr-6">
            <div className={`"w-4 h-4 sm:w-4 sm:h-4 rounded-full border-4 ${index == 0 ? 'border-black bg-black' : 'border-gray-400'} bg-white"`} />
            {
                index <= 1 && <div className="w-0.5 h-full bg-linear-to-b from-gray-300 to-gray-200 mt-2"></div>
            }
        </div>
        <div className="flex-1 pb-6 sm:pb-8">
            <div className="bg-white rounded-lg p-4 sm:p-6 group">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                        <Image
                            alt={`${exp.companyName} logo`}
                            src={exp.companyImageUrl}
                            preload
                            width={40}
                            height={40}
                            className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover mr-3 border border-gray-200"
                        />
                        <div className="flex flex-col">
                            <h4 className="text-base sm:text-lg font-semibold text-gray-900">
                                {exp.companyName}
                            </h4>
                            <span className="text-sm sm:text-base font-medium text-gray-700 mt-0.5">
                                {exp.jobTitle}
                            </span>
                        </div>
                    </div>
                    <div className="text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                        {exp.duration}
                    </div>
                </div>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
                    {exp.experienceMessage}
                </p>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                    {exp.skills.map((skill, i) => (
                        <SkillBadge key={i} label={skill} />
                    ))}
                </div>
            </div>
        </div>
    </div>
);
