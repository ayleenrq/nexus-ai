import { AWARDS } from '../data';

export default function AwardsSection() {
    return (
        <section className="px-6 md:px-10 py-32 border-t border-[#222222] bg-[#050505] relative z-10">
            {/* Section Header */}
            <div className="flex justify-between items-end mb-20">
                <h2 className="text-4xl md:text-5xl font-display">Recognitions.</h2>
                <span className="text-[#888888]">(*)</span>
            </div>

            {/* Awards List */}
            <div className="flex flex-col">
                {AWARDS.map((award) => (
                    <div
                        key={award.num}
                        className="flex flex-col md:flex-row items-start md:items-center justify-between py-6 border-t border-[#222222] text-sm hover:bg-[#111111] px-4 -mx-4 transition-colors"
                    >
                        <div className="flex items-center gap-10 w-full md:w-1/3 mb-4 md:mb-0">
                            <span className="text-[#888888] font-mono text-xs">{award.num}</span>
                            <span className="text-lg font-display">{award.title}</span>
                        </div>

                        <div className="w-full md:w-1/4 mb-2 md:mb-0">
                            <span className="text-[#888888] text-[10px] uppercase tracking-widest block mb-1">Project</span>
                            {award.project}
                        </div>

                        <div className="w-full md:w-1/4 mb-2 md:mb-0">
                            <span className="text-[#888888] text-[10px] uppercase tracking-widest block mb-1">Category</span>
                            {award.category}
                        </div>

                        <div className="w-full md:w-auto text-left md:text-right">
                            <span className="text-[#888888] text-[10px] uppercase tracking-widest block mb-1">Year</span>
                            {award.year}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Bar */}
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#888888] mt-10 pt-10 border-t border-[#222222]">
                <span>RECOGNITIONS</span>
                <span>NEXUS</span>
                <span>©2026</span>
            </div>
        </section>
    );
}
