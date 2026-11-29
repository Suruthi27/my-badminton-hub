import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Megaphone, Users } from 'lucide-react';
import { OVERVIEW_ADS } from '../data/badmintonData';
import { useHubAuth } from '../context/HubAuthContext';

export default function AcademyOverviewPage() {
    const { academyId } = useParams();
    const navigate = useNavigate();
    const { getAcademy, getAcademyPlayers } = useHubAuth();

    const academy = getAcademy(academyId);
    const players = getAcademyPlayers(academy.id);

    return (
        <div className="pb-16">
            <div className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link to="/badminton-hub" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-800">
                        <ArrowLeft className="w-4 h-4" /> Collaborating Academies
                    </Link>
                    <span className="text-xs font-semibold text-emerald-800">{academy.name}</span>
                </div>
            </div>

            <section className="bg-emerald-950 text-white py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div>
                        <span className="rounded-full bg-lime-400/20 px-3 py-1 text-xs font-bold text-lime-300">{academy.badge}</span>
                        <h1 className="text-3xl font-extrabold mt-2">{academy.name}</h1>
                        <p className="text-sm text-emerald-100 mt-1">{academy.city} · {academy.operatingHours}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate(`/academies/${academy.id}/hub`)}
                        className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 text-sm font-bold text-emerald-950 hover:bg-lime-300 cursor-pointer"
                    >
                        Enter Dedicated Academy Hub <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                    {/* Academy Information */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                            <Building2 className="w-5 h-5 text-emerald-800" />
                            <h2 className="text-lg font-bold">Academy Information</h2>
                        </div>
                        <p className="text-sm text-slate-600">{academy.tagline}</p>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Facilities</h3>
                                {academy.facilities.map((f) => (
                                    <div key={f} className="flex items-center gap-2 text-sm text-slate-700 mb-1">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {f}
                                    </div>
                                ))}
                            </div>
                            <div className="text-xs space-y-1 text-slate-600">
                                <div><strong>Head Coach:</strong> {academy.headCoach} ({academy.headCoachTitle})</div>
                                <div><strong>Surface:</strong> {academy.surface}</div>
                                <div><strong>Contact:</strong> {academy.contactEmail} · {academy.contactPhone}</div>
                            </div>
                        </div>
                    </section>

                    {/* Player Information */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                            <Users className="w-5 h-5 text-emerald-800" />
                            <h2 className="text-lg font-bold">Player Information</h2>
                        </div>
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                                    <th className="pb-2">Player</th><th className="pb-2">Batch</th><th className="pb-2">Standing</th><th className="pb-2 text-right">Attendance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {players.map((p) => (
                                    <tr key={p.id}>
                                        <td className="py-2.5 font-semibold">{p.name}</td>
                                        <td className="py-2.5 text-xs text-emerald-700">{p.batchName}</td>
                                        <td className="py-2.5 text-xs">{p.stateRank}</td>
                                        <td className="py-2.5 text-right font-semibold text-emerald-800">{p.attendanceRate}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </div>

                {/* 1-2 Advertisements */}
                <aside className="lg:col-span-4 space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
                        <Megaphone className="w-4 h-4 text-emerald-700" /> Advertisements
                    </div>
                    {OVERVIEW_ADS.slice(0, 2).map((ad) => (
                        <div key={ad.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 shadow-sm">
                            <div className="flex justify-between text-xs">
                                <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-600">Advertisement</span>
                                <span className="font-semibold text-emerald-800">{ad.sponsor}</span>
                            </div>
                            <h3 className="text-sm font-bold text-slate-900">{ad.headline}</h3>
                            <p className="text-xs text-slate-600">{ad.description}</p>
                        </div>
                    ))}
                </aside>
            </div>
        </div>
    );
}