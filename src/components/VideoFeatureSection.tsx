import { ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import videoSrc from '../assets/veo-4.mp4';

export default function VideoFeatureSection() {
    return (
        <section className="px-6 md:px-10 py-32 border-t border-[#222222] bg-[#050505] relative z-10" id="video-feature">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-10">
                <h2 className="text-4xl md:text-5xl font-display max-w-xl">
                    Observing Autonomy <br className="hidden md:block" />
                    <span className="text-[#888888]">in Motion.</span>
                </h2>
                <div className="max-w-xs md:text-right">
                    <p className="text-sm text-[#888888] mb-4">
                        A closer look at how our neural integrations perform within high-stakes, real-world operational environments.
                    </p>
                    <span className="text-[#888888] text-[10px] uppercase tracking-widest hidden md:inline-block">(*)</span>
                </div>
            </div>

            {/* Video Placeholder Area */}
            <div className="relative w-full aspect-video bg-[#111111] overflow-hidden group border border-[#222222]">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                    <source src={videoSrc} type="video/mp4" />
                </video>

                {/* Video Info Overlay overlaying the bottom edge */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 bg-gradient-to-t from-black/80 to-transparent flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div>
                        <div className="text-[10px] text-white uppercase tracking-widest mb-2 flex items-center gap-3">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            Live Feed Preview
                        </div>
                        <h3 className="text-xl md:text-2xl text-white font-display">System Demonstration</h3>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center mt-10 text-[10px] uppercase tracking-widest text-[#888888]">
                <span>NEXUS</span>
                <span className="flex-1 border-t border-[#222222] mx-6"></span>
                <span>©2026</span>
            </div>
        </section>
    );
}
