import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, UserPlus } from 'lucide-react';
import { useHubAuth } from '../../context/HubAuthContext';

export default function CoachAllocation() {
    const { academyId } = useParams();
    const { getAcademy, getAcademyBatches, getAcademyCoaches, assignCoachToBatch, createCoach } = useHubAuth();

    const academy = getAcademy(academyId);
    const batches = getAcademyBatches(academy.id);
    const coaches = getAcademyCoaches(academy.id);
    const [newCoach, setNewCoach] = useState({ name: '', role: '', email: '' });
    const [banner, setBanner] = useState('');

    const handleAssign = async (batchId, coachId) => {
        const coach = coaches.find((c) => c.id === coachId);
        if (!coach) return;
        await assignCoachToBatch(batchId, coach);
    };

    const handleCreateCoach = async (e) => {
        e.preventDefault();
        if (!newCoach.name.trim() || !newCoach.email.trim()) return;
        const created = await createCoach({ ...newCoach, academyId: academy.id });
        setBanner(`Coach account saved to database for ${created.name}.`);
        setNewCoach({ name: '', role: '', email: '' });
    };

    return (
        <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D152B] p-6 space-y-4">
                <h2 className="text-base font-bold text-white">Coach Allocation</h2>
                {batches.map((b) => (
                    <div key={b.id} className="rounded-xl border border-white/10 bg-[#060918] p-4 flex items-center justify-between gap-3">
                        <div>
                            <div className="text-sm font-bold text-white">{b.name}</div>
                            <div className="text-xs text-slate-400">{b.schedule}</div>
                        </div>
                        <select value={b.coachId || ''} onChange={(e) => handleAssign(b.id, e.target.value)} className="rounded-xl border border-white/15 bg-[#0D152B] px-3 py-2 text-xs font-semibold text-white">
                            {coaches.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                ))}
            </div>

            <form onSubmit={handleCreateCoach} className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D152B] p-6 space-y-3 h-fit">
                <h3 className="text-base font-bold text-white">Create Coach Account</h3>
                {banner && (
                    <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2.5 text-xs font-semibold text-cyan-300 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> {banner}
                    </div>
                )}
                <input type="text" required value={newCoach.name} onChange={(e) => setNewCoach({ ...newCoach, name: e.target.value })} placeholder="Coach Name" className="w-full rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white placeholder:text-slate-500" />
                <input type="text" value={newCoach.role} onChange={(e) => setNewCoach({ ...newCoach, role: e.target.value })} placeholder="Specialization" className="w-full rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white placeholder:text-slate-500" />
                <input type="email" required value={newCoach.email} onChange={(e) => setNewCoach({ ...newCoach, email: e.target.value })} placeholder="Email" className="w-full rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white placeholder:text-slate-500" />
                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 cursor-pointer">
                    <UserPlus className="w-4 h-4" /> Create Coach Account
                </button>
            </form>
        </div>
    );
}