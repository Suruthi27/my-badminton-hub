import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { useHubAuth } from '../context/HubAuthContext';

export default function HubLandingPage() {
    const navigate = useNavigate();
    const { academies } = useHubAuth();

    return (
        <div className="pb-16">
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                        Badminton Hub · Collaborating Academies
                    </span>
                    <h1 className="text-3xl font-extrabold text-slate-900 mt-3">Collaborating Badminton Academies</h1>
                    <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                        Select a collaborating badminton academy to view its overview, player roster, and enter its dedicated hub.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-2 gap-6">
                {academies.map((academy) => (
                    <article
                        key={academy.id}
                        onClick={() => navigate(`/academies/${academy.id}`)}
                        className="cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-emerald-600 hover:shadow-md transition"
                    >
                        <div className="bg-gradient-to-r from-emerald-950 to-emerald-800 p-5 text-white">
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-lime-300">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                {academy.badge}
                            </span>
                            <h2 className="text-xl font-bold mt-2">{academy.name}</h2>
                            <div className="flex items-center gap-1.5 text-xs text-emerald-100 mt-1">
                                <MapPin className="w-3.5 h-3.5 text-lime-300" />
                                {academy.city}
                            </div>
                        </div>

                        <div className="p-5 space-y-4">
                            <p className="text-sm text-slate-600">{academy.tagline}</p>
                            <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs">
                                <div><span className="text-slate-500 block">Courts</span><strong>{academy.courtsCount}</strong></div>
                                <div><span className="text-slate-500 block">Coaches</span><strong>{academy.coachesCount}</strong></div>
                                <div><span className="text-slate-500 block">Players</span><strong className="text-emerald-800">{academy.studentsCount}</strong></div>
                            </div>
                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs text-slate-500">Head Coach: <strong className="text-slate-800">{academy.headCoach}</strong></span>
                                <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white">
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