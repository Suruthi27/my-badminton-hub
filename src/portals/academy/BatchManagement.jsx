import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useHubAuth } from '../../context/HubAuthContext';

export default function BatchManagement() {
    const { academyId } = useParams();
    const { getAcademy, getAcademyBatches, getAcademyCoaches, createBatch, deleteBatch } = useHubAuth();

    const academy = getAcademy(academyId);
    const batches = getAcademyBatches(academy.id);
    const coaches = getAcademyCoaches(academy.id);

    const [name, setName] = useState('');
    const [coachId, setCoachId] = useState(coaches[0]?.id || '');

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        const coach = coaches.find((c) => c.id === coachId) || coaches[0];
        await createBatch({ academyId: academy.id, name: name.trim(), coach });
        setName('');
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleAdd} className="rounded-2xl border border-white/10 bg-[#0D152B] p-5 flex flex-wrap gap-3">
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="New Batch Name" className="flex-1 rounded-xl border border-white/15 bg-[#060918] px-3.5 py-2 text-sm text-white placeholder:text-slate-500" />
                <select value={coachId || coaches[0]?.id || ''} onChange={(e) => setCoachId(e.target.value)} className="rounded-xl border border-white/15 bg-[#060918] px-3 py-2 text-sm text-white">
                    {coaches.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 cursor-pointer">
                    <Plus className="w-4 h-4" /> Create Batch
                </button>
            </form>

            <div className="grid md:grid-cols-2 gap-5">
                {batches.map((b) => (
                    <div key={b.id} className="rounded-2xl border border-white/10 bg-[#0D152B] p-5 space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="rounded bg-orange-500/20 px-2 py-0.5 text-[11px] font-bold text-orange-300">{b.category}</span>
                                <h3 className="text-base font-bold text-white mt-1">{b.name}</h3>
                                <p className="text-xs text-slate-400">{b.schedule} · {b.courts}</p>
                            </div>
                            <button type="button" onClick={() => deleteBatch(b.id)} className="text-slate-400 hover:text-rose-400 cursor-pointer">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="text-xs text-slate-300">Coach: <strong className="text-cyan-300">{b.coachName}</strong> · {b.enrolled}/{b.capacity} Enrolled</div>
                    </div>
                ))}
            </div>
        </div>
    );
}