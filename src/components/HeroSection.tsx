import { ArrowUpRight } from 'lucide-react';
import heroBg from '../assets/veo-2.mp4';
import { HERO_CAPABILITIES } from '../data';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 md:px-10 overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <div
                    className="w-full h-full"
                    style={{
                        maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 75%)',
                        WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 75%)',
                    }}
                >
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover mix-blend-screen opacity-90 filter contrast-125 saturate-0"
                    >
                        <source src={heroBg} type="video/mp4" />
                    </video>
                </div>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 w-full h-full flex flex-col justify-between min-h-[70vh]">
                <div className="flex flex-col md:flex-row justify-between items-start mt-20 md:mt-32">
                    <div className="max-w-xs">
                        <p className="text-[10px] uppercase tracking-widest mb-4 text-[#888888]">
                            Initialize Sequence
                        </p>
                        <p className="text-sm leading-relaxed font-medium">
                            WE BUILD AUTONOMOUS SYSTEMS WITH UNPRECEDENTED INTELLIGENCE AND MEASURABLE IMPACT.
                        </p>
                    </div>

                    <div className="mt-10 md:mt-0 text-[10px] uppercase tracking-widest space-y-2 text-right">
                        {HERO_CAPABILITIES.map(({ num, label }) => (
                            <div key={num} className="flex justify-end gap-4">
                                <span className="text-[#888888]">{num}</span>
                                <span>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-end mt-auto pt-20">
                    <button
                        className="w-16 h-16 rounded-full border border-[#222222] flex items-center justify-center hover:bg-white hover:text-black transition-colors backdrop-blur-sm bg-black/20"
                        aria-label="Scroll down"
                    >
                        <ArrowUpRight className="w-6 h-6" />
                    </button>
                    <div className="text-6xl md:text-8xl font-display font-light tracking-tighter">
                        © 2026
                    </div>
                </div>
            </div>
        </section>
    );
}
