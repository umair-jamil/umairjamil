import TestimonialCard from "@/components/hero/TestimonialCard";
import { testimonials } from "@/utils/testimonials";
import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-80px)]">
        <div className="flex items-center justify-center p-8 bg-[#212020]">
            <div className="text-white p-4 sm:p-6 lg:p-8 animate-fade-in-up">
                <div className="flex flex-col space-y-4 sm:space-y-6 ">
                    {/* image */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-md overflow-hidden mx-auto sm:mx-0">
                        <Image src={"/images/umairjamil.jpg"}
                            className="object-cover"
                            priority
                            fill
                            alt={"Umair Jamil profile picture"} />
                    </div>
                    {/* name */}
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 text-center sm:text-left mb-1">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Muhammad Umair Jamil</h1>
                        <span className="text-xl sm:text-2xl">👨‍💻🧠</span>
                    </div>
                    {/* Sub headline */}
                    <div className="text-lg italic font-light text-gray-300 font-serif mt-0">Architecting Softwares since 2020</div>
                    {/* description */}
                    <div className="text-white text-sm sm:text-base leading-relaxed max-w-sm sm:max-w-md lg:max-w-lg mx-auto sm:mx-0 text-center sm:text-left">
                        <p className="mb-3 text-gray-200">Hi, I’m Umair Jamil, an AI engineer with a background in backend and mobile app development. I design systems that automate workflows, enhance user experiences, and bring intelligence to everyday products.</p>
                        <p className="mb-3 text-gray-200">With over four years of experience, I’ve built scalable platforms using Python, Django, and Node.js combining strong architecture with real-world performance and reliability.</p>
                        <p className="mb-3 text-gray-200">My goal is to create smart, efficient, and human-centered technology that helps products grow effortlessly.</p>
                    </div>
                    {/* social links */}
                    <Link
                        href="mailto:umairjamil348@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-2 bg-white hover:bg-primary rounded-lg py-2 px-3 text-sm font-medium text-gray-800 max-w-40 w-full sm:w-auto"
                    >
                        <Mail className="w-4 h-8" />
                        <span>Contact Me</span>
                    </Link>
                </div>
            </div>
        </div>
        {/* testimonials */}
        <div className="bg-white flex flex-col justify-start pt-8 p-4 sm:p-6 lg:p-8 space-y-4 -mt-2">
            <div className="p-4 sm:p-6 lg:p-8 animate-fade-in-up -mt-2">

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Testimonials</h2>
                <div className="space-y-6">
                    {
                        testimonials.map((t) => (<TestimonialCard key={t.imageUrl} testimonial={t} />))
                    }
                </div>
            </div>
        </div>
    </section>;
}