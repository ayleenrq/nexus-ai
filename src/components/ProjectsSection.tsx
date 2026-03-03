import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data';

export default function ProjectsSection() {
    return (
        <section className="py-32 border-t border-[#222222] overflow-hidden bg-[#050505] relative z-10">
            {/* Section Header */}
            <div className="px-6 md:px-10 flex flex-col md:flex-row justify-between items-end mb-20">
                <h2 className="text-4xl md:text-5xl font-display max-w-sm">
                    Real Results for Our Partners.
                </h2>
                <p className="text-sm text-[#888888] max-w-xs text-right mt-10 md:mt-0">
                    Selected deployments that highlight our technical approach and proven impact.
                </p>
                <span className="text-[#888888] hidden md:block">(*)</span>
            </div>

            {/* Cards */}
            <div className="relative w-full flex items-center py-10">
                {/* Background watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 whitespace-nowrap">
                    <span className="text-[15vw] font-display font-bold tracking-tighter">DEPLOYMENTS</span>
                </div>

                <div className="flex gap-10 px-6 md:px-10 overflow-x-auto pb-10 relative z-10 snap-x hide-scrollbar w-full">
                    {PROJECTS.map((project) => (
                        <div key={project.id} className="min-w-[300px] md:min-w-[400px] snap-center group cursor-pointer">
                            <div className="aspect-[4/5] bg-[#111111] mb-6 overflow-hidden relative">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-100 filter grayscale group-hover:grayscale-0"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                                <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all">
                                    <ArrowUpRight className="w-5 h-5" />
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-display mb-1">{project.title}</h3>
                                    <p className="text-xs text-[#888888] uppercase tracking-widest">{project.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
