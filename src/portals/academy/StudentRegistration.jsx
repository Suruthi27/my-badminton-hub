import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { useHubAuth } from '../../context/HubAuthContext';

export default function StudentRegistration() {
    const { academyId } = useParams();
    const { getAcademy, getAcademyPlayers, getAcademyBatches, registerStudent, removeStudent } = useHubAuth();

    const academy = getAcademy(academyId);
    const academyPlayers = getAcademyPlayers(academy.id);
    const academyBatches = getAcademyBatches(academy.id);

    const [form, setForm] = useState({
        name: '',
        age: '14',
        division: 'U-15 Boys Singles',
        batchId: academyBatches[0]?.id || '',
        parentName: '',
        membership: 'Quarterly Pro',
    });
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        const batch = academyBatches.find((b) => b.id === form.batchId) || academyBatches[0];
        if (!batch) return;

        setSaving(true);
        try {
            await registerStudent({ ...form, academyId: academy.id }, batch);
            setMessage(`${form.name.trim()} saved to database in ${batch.name}.`);
            setForm((prev) => ({ ...prev, name: '', parentName: '' }));
        } catch (err) {
            alert('Failed to register student: ' + err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="grid lg:grid-cols-12 gap-6">
            <form onSubmit={handleSubmit} className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D152B] p-6 space-y-4 h-fit">
                <h2 className="text-base font-bold text-white">Student Registration</h2>
                {message && (
                    <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> {message}
                    </div>
                )}
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Player Full Name" className="w-full rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white placeholder:text-slate-500" />
                <div className="grid grid-cols-2 gap-3">
                    <input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white" placeholder="Age" />
                    <select value={form.division} onChange={(e) => setForm({ ...form, division: e.target.value })} className="rounded-xl border border-white/15 bg-[#060918] px-3 py-2 text-sm text-white">
                        <option>U-13 Foundation</option><option>U-15 Boys Singles</option><option>U-17 Girls Singles</option><option>U-17 Boys Singles</option><option>Senior Men Singles</option>
                    </select>
                </div>
                <select value={form.batchId || academyBatches[0]?.id || ''} onChange={(e) => setForm({ ...form, batchId: e.target.value })} className="w-full rounded-xl border border-white/15 bg-[#060918] px-3 py-2 text-sm text-white">
                    {academyBatches.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.coachName})</option>)}
                </select>
                <div className="grid grid-cols-2 gap-3">
                    <input type="text" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="Parent / Guardian" className="rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white placeholder:text-slate-500" />
                    <select value={form.membership} onChange={(e) => setForm({ ...form, membership: e.target.value })} className="rounded-xl border border-white/15 bg-[#060918] px-3 py-2 text-sm text-white">
                        <option>Monthly Junior</option><option>Quarterly Pro</option><option>Annual Elite</option>
                    </select>
                </div>
                <button type="submit" disabled={saving} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 cursor-pointer disabled:opacity-50">
                    <Plus className="w-4 h-4" /> {saving ? 'Saving...' : 'Register Student'}
                </button>
            </form>

            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D152B] p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base font-bold text-white">Registered Students</h3>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-300">{academyPlayers.length} Athletes</span>
                </div>
                <div className="divide-y divide-white/10">
                    {academyPlayers.map((p) => (
                        <div key={p.id} className="py-3 flex items-center justify-between gap-2">
                            <div>
                                <div className="text-sm font-semibold text-white">{p.name} · Age {p.age}</div>
                                <div className="text-xs text-slate-400">{p.division} · Parent: {p.parentName}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="rounded-lg bg-cyan-500/15 border border-cyan-400/20 px-2.5 py-1 text-xs font-semibold text-cyan-300">{p.batchName}</span>
                                <button type="button" onClick={() => removeStudent(p)} className="p-1.5 text-slate-400 hover:text-rose-400 cursor-pointer">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}