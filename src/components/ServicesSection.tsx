import { SERVICES } from '../data';

export default function ServicesSection() {
    return (
        <section className="px-6 md:px-10 py-32 border-t border-[#222222] bg-[#050505] relative z-10">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row justify-between mb-20">
                <h2 className="text-4xl md:text-5xl font-display mb-10 md:mb-0">Capabilities.</h2>
                <div className="max-w-2xl">
                    <p className="text-2xl md:text-4xl font-light leading-tight text-[#888888]">
                        Comprehensive{' '}
                        <span className="text-white">AI solutions</span>{' '}
                        designed to make your operations{' '}
                        <span className="text-white">faster and smarter.</span>
                    </p>
                    <div className="flex justify-between items-center mt-10 text-[10px] uppercase tracking-widest text-[#888888]">
                        <span>(*)</span>
                        <div className="flex gap-4">
                            <span>NEXUS</span>
                            <span>©2026</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Services List */}
            <div className="flex flex-col">
                {SERVICES.map((service) => (
                    <div
                        key={service.num}
                        className="group flex flex-col md:flex-row items-baseline justify-between py-10 border-t border-[#222222] cursor-pointer hover:bg-[#111111] transition-colors px-4 -mx-4"
                    >
                        <div className="text-sm font-mono text-[#888888] mb-4 md:mb-0">{service.num}</div>
                        <div className="text-4xl md:text-6xl font-display font-light group-hover:translate-x-4 transition-transform duration-500">
                            {service.title}
                        </div>
                        <div className="text-sm text-[#888888] hidden md:block">{service.desc}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
