import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { useHubAuth } from '../context/HubAuthContext';

export default function HubLandingPage() {
    const navigate = useNavigate();
    const { academies } = useHubAuth();

    return (
        <div className="pb-16">
            <section className="relative overflow-hidden border-b border-white/10 bg-[#090F24] racket-mesh-bg">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            GameChanger4U · Badminton Hub
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
                            Collaborating{' '}
                            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent">
                                Badminton Academies
                            </span>
                        </h1>
                        <p className="text-sm text-slate-300 mt-3 max-w-xl leading-relaxed">
                            Select a collaborating badminton academy to explore its overview, player roster, and enter its
                            dedicated academy hub.
                        </p>
                    </div>

                    <img
                        src="/logo.jpg"
                        alt="GameChanger4U"
                        className="w-36 h-36 rounded-3xl object-cover ring-1 ring-white/15 shadow-2xl shadow-cyan-500/20"
                    />
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-2 gap-6">
                {academies.map((academy) => (
                    <article
                        key={academy.id}
                        onClick={() => navigate(`/academies/${academy.id}`)}
                        className="cursor-pointer rounded-2xl border border-white/10 bg-[#0D152B] overflow-hidden shadow-lg hover:border-cyan-400/60 hover:shadow-cyan-500/10 transition"
                    >
                        <div className="bg-gradient-to-r from-orange-500/20 via-[#0F1936] to-cyan-500/20 border-b border-white/10 p-5 text-white">
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                                <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
                                {academy.badge}
                            </span>
                            <h2 className="text-xl font-bold mt-2">{academy.name}</h2>
                            <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-1">
                                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                                {academy.city}
                            </div>
                        </div>

                        <div className="p-5 space-y-4">
                            <p className="text-sm text-slate-300">{academy.tagline}</p>
                            <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#060918] border border-white/10 p-3 text-xs">
                                <div><span className="text-slate-400 block">Courts</span><strong className="text-white">{academy.courtsCount}</strong></div>
                                <div><span className="text-slate-400 block">Coaches</span><strong className="text-white">{academy.coachesCount}</strong></div>
                                <div><span className="text-slate-400 block">Players</span><strong className="text-cyan-400">{academy.studentsCount}</strong></div>
                            </div>
                            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                                <span className="text-xs text-slate-400">
                                    Head Coach: <strong className="text-slate-200">{academy.headCoach}</strong>
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-orange-500 to-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950">
                                    View Overview <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </div>
    );
}