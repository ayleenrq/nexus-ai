interface StatItem {
    value: string;
    suffix: string;
    label: string;
}

const STATS: StatItem[] = [
    { value: '500', suffix: '+', label: 'Systems\nDeployed' },
    { value: '99', suffix: '%', label: 'Uptime\nReliability' },
    { value: '50', suffix: 'M+', label: 'Operations\nPer Second' },
];

export default function StatsSection() {
    return (
        <section className="px-6 md:px-10 py-20 border-t border-[#222222] bg-[#050505] relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                {STATS.map(({ value, suffix, label }) => (
                    <div key={label}>
                        <div className="text-5xl md:text-7xl font-display font-light mb-2">
                            {value}<span className="text-[#888888]">{suffix}</span>
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-[#888888] whitespace-pre-line">
                            {label}
                        </div>
                    </div>
                ))}

                <div className="flex items-center">
                    <p className="text-sm text-[#888888] leading-relaxed">
                        <span className="text-white font-medium">nexus®</span>{' '}
                        Every system we deploy is engineered for long-term autonomy and success.
                    </p>
                </div>
            </div>
        </section>
    );
}
