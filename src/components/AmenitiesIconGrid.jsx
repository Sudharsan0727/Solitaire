import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneInputField from './PhoneInputField';
import EnquiryModal from './EnquiryModal';

const AmenitiesIconGrid = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();
    // 6 Premium amenities mirroring the structure
    const allAmenities = [
        {
            title: "Kids play area",
            description: "A safe and fun environment for children to explore and play.",
            icon: (
                <svg className="w-12 h-12 mb-4" fill="currentColor" viewBox="0 0 24 24">
                    {/* Fulcrum/Base */}
                    <path d="M10 22h4l-1-4h-2l-1 4z" />
                    <circle cx="12" cy="17" r="1.5" />
                    {/* The Seesaw Plank (Inclined) */}
                    <rect x="2" y="15" width="20" height="1.2" transform="rotate(-12 12 16)" rx="0.5" />
                    {/* Left Child (Lower) */}
                    <g transform="translate(6, 14) rotate(-12)">
                        <circle cx="-1" cy="-6" r="1.8" /> {/* Head */}
                        <path d="M-2 -4c-0.5 1-1 3.5-1 4.5s0.5 2.5 1.5 2.5 2-1 2-2c0-1-0.5-4-1-5z" /> {/* Body */}
                        <path d="M0 -1h2.5v2" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" /> {/* Arm/Handle */}
                    </g>
                    {/* Right Child (Higher) */}
                    <g transform="translate(18, 11.5) rotate(-12)">
                        <circle cx="1" cy="-6" r="1.8" /> {/* Head */}
                        <path d="M0 -4c-0.5 1-1 3.5-1 4.5s0.5 2.5 1.5 2.5 2-1 2-2c0-1-0.5-4-1-5z" /> {/* Body */}
                        <path d="M0 -1h-2.5v2" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" /> {/* Arm/Handle */}
                    </g>
                </svg>
            )
        },
        {
            title: "Open air theatre",
            description: "Watch your favorite movies under the starry night sky.",
            icon: (
                <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {/* Stage Platform */}
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M2 19h20M4 19L2 22h20l-2-3" />
                    {/* Lighting Rig Frame */}
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M5 19V5c0-1 1-2 2-2h10c1 0 2 1 2 2v14" />
                    {/* Spotlights */}
                    <circle cx="8" cy="5" r="1" fill="currentColor" />
                    <circle cx="12" cy="5" r="1" fill="currentColor" />
                    <circle cx="16" cy="5" r="1" fill="currentColor" />
                    {/* Beam Effects */}
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8 6l-2 5M12 6v6M16 6l2 5" opacity="0.3" />
                </svg>
            )
        },
        {
            title: "Yoga/Meditation Garden",
            description: "A tranquil space dedicated to wellness and inner peace.",
            icon: (
                <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    {/* Topknot/Bun */}
                    <circle cx="12" cy="2.5" r="1.2" />
                    {/* Head Silhouette */}
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5c-1.5 0-2.8 1.2-2.8 2.8 0 1 0.5 1.8 1.3 2.3 0.5 0.3 1 0.5 1.5 0.5s1-0.2 1.5-0.5c0.8-0.5 1.3-1.3 1.3-2.3 0-1.6-1.3-2.8-2.8-2.8z" />
                    {/* Torso and Dress outline */}
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 10.5c-2 1-3.5 2.5-4 5M14 10.5c2 1 3.5 2.5 4 5M9.5 11c0 1.5 1 2.5 2.5 2.5s2.5-1 2.5-2.5" opacity="0.8" />
                    {/* Arms reaching for knees */}
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 13.5L3 18.5l3.5 2.5M17 13.5L21 18.5l-3.5 2.5" />
                    {/* Seated Crossed Legs Base */}
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 21h20c-1-3-4-4.5-5-4.5H7c-1 0-4 1.5-5 4.5z" />
                </svg>
            )
        },
        {
            title: "Swimming pool",
            description: "Relax, refresh, and unwind in our luxurious pool.",
            icon: (
                <svg className="w-12 h-12 mb-4" fill="currentColor" viewBox="0 0 24 24">
                    {/* Swimmer Silhouette */}
                    <path d="M18.5 10c0-1.4-1.1-2.5-2.5-2.5s-2.5 1.1-2.5 2.5 1.1 2.5 2.5 2.5 2.5-1.1 2.5-2.5z" /> {/* Head */}
                    <path d="M16.5 10c-1.5-.5-3-1.5-4.5-3.5L8 3c-1-1-1.5.5-1 1l3 4.5c.5.8 1.5 1.5 2.5 1.8l-7.5 5.2h11.5L20 11.5l-3.5-1.5z" /> {/* Body and High Arch Arm */}
                    
                    {/* Three Wave Lines */}
                    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                        <path d="M2 15c2-1 3-1 5 0s3 1 5 0 3-1 5 0 3 1 5 0" />
                        <path d="M2 18c2-1 3-1 5 0s3 1 5 0 3-1 5 0 3 1 5 0" />
                        <path d="M2 21c2-1 3-1 5 0s3 1 5 0 3-1 5 0 3 1 5 0" />
                    </g>
                </svg>
            )
        },
        {
            title: "Co-working space",
            description: "A productive and inspiring environment to work from home effectively.",
            icon: (
                <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            title: "Gym",
            description: "Stay fit with our state-of-the-art fitness equipment.",
            icon: (
                <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 7v10M18 7v10M4 9a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1V9zm12 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1V9zM8 12h8" />
                </svg>
            )
        }
    ];

    return (
        <section id="features" className="section-padding bg-white relative border-y border-gray-100">
            <div className="lux-container max-w-7xl mx-auto relative z-10">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-12 lg:mb-16 animate-fade-up">
                    <h2 className="text-3xl md:text-5xl lg:text-[56px] font-heading text-luxury-black mb-6 uppercase tracking-wide leading-[1.1]">
                        AMENITIES
                    </h2>
                    <p className="text-luxury-text max-w-2xl mx-auto text-[16px] lg:text-[18px] leading-relaxed">
                        Discover a world of thoughtfully curated amenities designed to bring comfort, convenience, and luxury to your modern lifestyle.
                    </p>
                </div>

                {/* Small Icon Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 lg:gap-8 animate-fade-up animate-delay-1">
                    {allAmenities.map((item, index) => (
                        <div 
                            key={index} 
                            className="group flex flex-col items-center justify-center p-6 lg:p-8 bg-[#fff1f2] hover:bg-[#9E212A] border border-gold/20 rounded-2xl transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(158,33,42,0.4)] cursor-pointer hover:-translate-y-3 aspect-[4/5] sm:aspect-square"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="text-gold group-hover:text-white transition-colors duration-500 mb-6 transform group-hover:scale-110">
                                {React.cloneElement(item.icon, { className: "w-12 h-12 lg:w-14 lg:h-14 m-0 stroke-[1.2]" })}
                            </div>
                            
                            <h4 className="text-[14px] lg:text-[15px] font-heading text-center text-luxury-black group-hover:text-white transition-colors duration-500 leading-snug px-1">
                                {item.title}
                            </h4>
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center animate-fade-up animate-delay-2">
                    <button onClick={() => setIsModalOpen(true)} className="btn-gold !flex items-center justify-center gap-2 !py-3 px-6 md:!px-8 text-[12px] md:text-[14px] font-bold tracking-[0.1em] whitespace-nowrap">
                        <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        VIEW ALL FEATURES
                    </button>
                </div>

            </div>

            {/* Popup Form Modal */}
            <EnquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
};

export default AmenitiesIconGrid;
