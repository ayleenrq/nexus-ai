import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

const FILTER_TAGS = ['Robotics', 'AI Integration', 'Data Analysis'];

export default function TestimonialsSection() {
    return (
        <section className="px-6 md:px-10 py-32 border-t border-[#222222] bg-[#050505] relative z-10">
            {/* Section Header */}
            <div className="flex justify-between items-end mb-20">
                <h2 className="text-4xl md:text-5xl font-display">System Feedback.</h2>
                <span className="text-[#888888]">(*)</span>
            </div>

            <div className="">
                {/* Filter Tags */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {FILTER_TAGS.map((tag, i) => (
                        <span
                            key={tag}
                            className={`px-4 py-1.5 rounded-full border text-[10px] uppercase tracking-widest cursor-pointer transition-colors ${i === 1
                                ? 'border-white text-white bg-white/10'
                                : 'border-[#222222] hover:bg-white hover:text-black'
                                }`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Testimonials List */}
                <div className="space-y-2">
                    {TESTIMONIALS.map((client) => (
                        <div key={client.num} className="border-t border-[#222222] pt-6 pb-4">
                            <div className="flex justify-between items-center cursor-pointer group">
                                <div className="flex items-center gap-6">
                                    <span className="text-[#888888] font-mono text-xs">{client.num}</span>
                                    <span
                                        className={`text-2xl md:text-3xl font-display ${client.active
                                            ? 'text-white'
                                            : 'text-[#888888] group-hover:text-white transition-colors'
                                            }`}
                                    >
                                        {client.name}
                                    </span>
                                </div>
                                {client.active && <ArrowUpRight className="w-5 h-5" />}
                            </div>

                            {client.active && client.text && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-6 text-[#888888] text-sm leading-relaxed max-w-4xl"
                                >
                                    {client.text}
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
