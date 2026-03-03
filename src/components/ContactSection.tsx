import { ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
    return (
        <section className="px-6 md:px-10 py-32 border-t border-[#222222] bg-[#111111] relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                {/* Left — contact info */}
                <div className="flex flex-col justify-between">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#888888] mb-10">CONTACT</p>
                        <h2 className="text-6xl md:text-8xl font-display mb-10 tracking-tighter">Initialize.</h2>
                        <p className="text-lg text-[#888888] max-w-sm leading-relaxed">
                            Tell us your parameters — from autonomous robotics to cognitive AI integration.
                        </p>
                        <div className="mt-10 text-xl font-display text-[#888888]">(*)</div>
                    </div>

                    <div className="mt-20">
                        <p className="text-sm text-[#888888] max-w-xs leading-relaxed">
                            We'd love to hear your operational requirements and explore how we can elevate your systems.
                        </p>
                        <div className="mt-10 text-4xl font-display">®</div>
                    </div>
                </div>

                {/* Right — form */}
                <div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#888888] mb-20">
                        <span>NEXUS</span>
                        <span>©2026</span>
                    </div>

                    <form className="space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <input
                                type="text"
                                placeholder="First Name"
                                className="bg-transparent border-b border-[#222222] pb-4 outline-none focus:border-white transition-colors text-sm placeholder:text-[#888888]"
                            />
                            <input
                                type="text"
                                placeholder="Last Name"
                                className="bg-transparent border-b border-[#222222] pb-4 outline-none focus:border-white transition-colors text-sm placeholder:text-[#888888]"
                            />
                        </div>

                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full bg-transparent border-b border-[#222222] pb-4 outline-none focus:border-white transition-colors text-sm placeholder:text-[#888888]"
                        />

                        <textarea
                            placeholder="Type your message here"
                            rows={4}
                            className="w-full bg-transparent border-b border-[#222222] pb-4 outline-none focus:border-white transition-colors text-sm resize-none placeholder:text-[#888888]"
                        />

                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-10">
                            <label className="flex items-start gap-4 cursor-pointer max-w-xs group">
                                <div className="w-4 h-4 mt-0.5 border border-[#888888] group-hover:border-white transition-colors flex-shrink-0" />
                                <span className="text-[10px] text-[#888888] uppercase tracking-widest leading-relaxed">
                                    I give NEXUS permission to contact me at this email address.
                                </span>
                            </label>

                            <div className="flex flex-col items-start md:items-end gap-6 w-full md:w-auto">
                                <p className="text-[10px] text-[#888888] text-left md:text-right max-w-[200px] leading-relaxed">
                                    This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                                </p>
                                <button
                                    type="submit"
                                    className="px-8 py-3 rounded-full border border-[#222222] hover:bg-white hover:text-black transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest"
                                >
                                    Submit <ArrowUpRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
