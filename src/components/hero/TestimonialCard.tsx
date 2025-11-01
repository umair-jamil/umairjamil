import { Testimonial } from '@/utils/types';
import Image from 'next/image';

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative">
                    <Image
                        src={testimonial.imageUrl}
                        alt={testimonial.name}
                        width={65}
                        height={65}
                        priority
                        className="object-cover object-center w-full h-full"
                    />
                </div>


                {/* Content */}
                <div className="flex-1">
                    {/* Name + Role + Date */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <div>
                            <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{testimonial.name}</h4>
                            <p className="text-xs sm:text-sm text-gray-600">{testimonial.role}</p>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">{testimonial.date}</p>
                    </div>

                    {/* Relation */}
                    <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-3">{`${testimonial.name.split(" ")[0]} was Umair's client`}</p>

                    {/* Quote */}
                    <blockquote className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">{testimonial.message}</blockquote>
                </div>
            </div>
        </div>
    );
}