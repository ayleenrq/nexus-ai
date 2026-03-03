import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            className="fixed top-0 w-full z-50 transition-all duration-300"
            initial={false}
            animate={{
                backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.75)' : 'rgba(0, 0, 0, 0)',
                backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
                WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
                borderColor: scrolled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0)',
                borderBottomWidth: scrolled ? '1px' : '0px',
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
            <div
                className="flex justify-between items-center transition-all duration-300"
                style={{ padding: scrolled ? '1rem 2rem' : '2rem 2.5rem' }}
            >
                {/* Logo */}
                <motion.div
                    className="font-display font-bold tracking-tighter text-white select-none relative"
                    animate={{ fontSize: scrolled ? '2rem' : '3.5rem' }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    nexus<span className="text-sm absolute top-0 -right-4">®</span>
                </motion.div>

                {/* Right Nav cluster */}
                <div className="flex gap-8 items-center">
                    <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/90">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse block shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                        <div>
                            <p>System Online</p>
                            <p className="text-[#888888]">v2.0.4</p>
                        </div>
                    </div>

                    <div className="hidden md:block text-[10px] uppercase tracking-widest text-right text-white/90">
                        <p>11:33 AM</p>
                        <p className="text-[#888888]">(GMT+7)</p>
                    </div>

                    <button
                        onClick={() => setMenuOpen((o) => !o)}
                        className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-white"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    >
                        <motion.div
                            animate={{ rotate: menuOpen ? 90 : 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </motion.div>
                    </button>
                </div>
            </div>

            {/* Expandable Menu Drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-white/10 bg-black/50 backdrop-blur-xl"
                    >
                        <ul className="flex flex-col px-8 py-8 gap-6 text-xs uppercase tracking-[0.2em] text-[#888888]">
                            {['Capabilities', 'Projects', 'Recognitions', 'System Feedback', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                                        onClick={() => setMenuOpen(false)}
                                        className="hover:text-white transition-colors block py-2"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
