export default function Footer() {
    return (
        <footer className="px-6 md:px-10 pt-20 pb-10 bg-[#050505] relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left text-[10px] uppercase tracking-widest text-[#888888] mb-32">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <a href="mailto:systems@nexus.ai" className="hover:text-white transition-colors border-b border-transparent hover:border-white pb-1">
                        + WRITE TO EMAIL
                    </a>
                    <p className="mt-4 leading-relaxed">© 2026 NEXUS<br />ALL RIGHTS RESERVED</p>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <p className="text-lg text-white font-mono mb-2">1-800-NEXUS-AI</p>
                    <a href="mailto:systems@nexus.ai" className="hover:text-white transition-colors">
                        SYSTEMS@NEXUS.AI
                    </a>
                    <p className="mt-4 leading-relaxed">ADDRESS:<br />SILICON VALLEY, CA</p>
                </div>

                <div className="flex flex-col items-center md:items-end gap-2">
                    <a href="#" className="hover:text-white transition-colors border-b border-transparent hover:border-white pb-1">
                        + SECURE COMM
                    </a>
                    <p className="mt-4 text-center md:text-right leading-relaxed">
                        THE SITE HAS BEEN DEVELOPED BY<br />
                        <span className="text-white">NEXUS CORE</span>
                    </p>
                </div>
            </div>

            {/* Large wordmark */}
            <div className="w-full overflow-hidden flex justify-center items-center select-none">
                <h1 className="text-[25vw] font-display font-bold tracking-tighter leading-none text-white opacity-90">
                    nexus<span className="text-[5vw] align-top">®</span>
                </h1>
            </div>
        </footer>
    );
}
