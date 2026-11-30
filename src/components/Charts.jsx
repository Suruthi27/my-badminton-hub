export function ShuttleLogo({ className = 'w-10 h-10' }) {
    return (
        <img
            src="/logo.jpg"
            alt="GameChanger4U Logo"
            className={`${className} rounded-xl object-cover ring-1 ring-white/15 shadow-md shadow-cyan-500/20`}
        />
    );
}

export function SkillBarChart({ skills }) {
    const entries = [
        { key: 'footwork', label: 'Footwork & Agility', value: skills.footwork },
        { key: 'netPlay', label: 'Net Play & Deception', value: skills.netPlay },
        { key: 'smashPower', label: 'Smash Execution', value: skills.smashPower },
        { key: 'defense', label: 'Defensive Recovery', value: skills.defense },
        { key: 'stamina', label: 'Match Stamina', value: skills.stamina },
    ];

    return (
        <div className="space-y-3">
            {entries.map((item) => (
                <div key={item.key}>
                    <div className="flex items-center justify-between text-xs font-medium mb-1">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="font-semibold text-cyan-400">{item.value}/100</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400"
                            style={{ width: `${item.value}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function ProgressSparkChart({ values = [], labels = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'] }) {
    const width = 320;
    const height = 110;
    const padX = 18;
    const padY = 14;
    const points = values.map((v, i) => ({
        x: padX + (i * (width - padX * 2)) / Math.max(values.length - 1, 1),
        y: height - padY - ((v - 50) / 50) * (height - padY * 2),
        v,
    }));

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-32">
            <defs>
                <linearGradient id="gcLineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
            </defs>
            <polyline
                fill="none"
                stroke="url(#gcLineGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points.map((p) => `${p.x},${p.y}`).join(' ')}
            />
            {points.map((p, idx) => (
                <g key={idx}>
                    <circle cx={p.x} cy={p.y} r="4" fill="#060918" stroke="#22D3EE" strokeWidth="2.5" />
                    <text x={p.x} y={p.y - 9} textAnchor="middle" className="fill-amber-300 text-[9px] font-semibold">
                        {p.v}
                    </text>
                    <text x={p.x} y={height - 1} textAnchor="middle" className="fill-slate-400 text-[9px]">
                        {labels[idx] || ''}
                    </text>
                </g>
            ))}
        </svg>
    );
}