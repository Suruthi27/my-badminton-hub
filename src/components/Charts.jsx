export function ShuttleLogo({ className = 'w-8 h-8' }) {
    return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
            <rect width="36" height="36" rx="10" fill="#064E3B" />
            <path
                d="M11 25L15 21M15 21L13.5 11.5L24.5 22.5L15 21Z"
                stroke="#A3E635"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path d="M16.5 13L23 19.5M19 10.5L25.5 17" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
            <circle cx="11.5" cy="24.5" r="2.75" fill="#A3E635" />
        </svg>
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
                        <span className="text-slate-700">{item.label}</span>
                        <span className="font-semibold text-emerald-800">{item.value}/100</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-700 to-lime-500"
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
            <polyline
                fill="none"
                stroke="#047857"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points.map((p) => `${p.x},${p.y}`).join(' ')}
            />
            {points.map((p, idx) => (
                <g key={idx}>
                    <circle cx={p.x} cy={p.y} r="4" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
                    <text x={p.x} y={p.y - 9} textAnchor="middle" className="fill-emerald-900 text-[9px] font-semibold">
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