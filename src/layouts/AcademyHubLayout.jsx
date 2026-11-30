import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
    ArrowLeft, Bell, Building2, CalendarClock, CalendarDays, ClipboardCheck,
    CreditCard, LayoutDashboard, Layers, Menu, TrendingUp, UserCheck, UserPlus, Users, Video, X,
} from 'lucide-react';
import { ShuttleLogo } from '../components/Charts';
import { useHubAuth } from '../context/HubAuthContext';

const ROLE_NAVS = {
    academy: [
        { to: 'academy', label: 'Student Registration', icon: UserPlus, end: true },
        { to: 'academy/batches', label: 'Batch Management', icon: Layers },
        { to: 'academy/coaches', label: 'Coach Allocation', icon: UserCheck },
        { to: 'academy/attendance', label: 'Attendance Tracking', icon: ClipboardCheck },
        { to: 'academy/memberships', label: 'Membership Management', icon: CreditCard },
        { to: 'academy/schedule', label: 'Training Schedule', icon: CalendarDays },
        { to: 'academy/bookings', label: 'Smart Booking Management', icon: CalendarClock },
    ],
    coach: [
        { to: 'coach', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: 'coach/performance', label: 'Player Performance', icon: TrendingUp },
        { to: 'coach/videos', label: 'Video Management', icon: Video },
        { to: 'coach/notifications', label: 'Notification System', icon: Bell },
    ],
    player: [
        { to: 'player', label: 'Performance', icon: TrendingUp, end: true },
        { to: 'player/development', label: 'Player Development', icon: Users },
        { to: 'player/notifications', label: 'Notifications', icon: Bell },
        { to: 'player/updates', label: 'Training Updates', icon: CalendarClock },
    ],
};

export default function AcademyHubLayout() {
    const { academyId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const { getAcademy } = useHubAuth();
    const [mobileOpen, setMobileOpen] = useState(false);

    const academy = getAcademy(academyId);
    const activeRole = location.pathname.includes('/hub/coach')
        ? 'coach'
        : location.pathname.includes('/hub/player')
            ? 'player'
            : 'academy';

    const navItems = ROLE_NAVS[activeRole];

    const handleRoleChange = (role) => {
        setMobileOpen(false);
        navigate(`/academies/${academy.id}/hub/${role}`);
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#060918] text-slate-100">
            <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090F24]/95 backdrop-blur-md">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen((v) => !v)}
                            className="lg:hidden rounded-lg border border-white/15 p-2 text-slate-200"
                        >
                            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                        </button>
                        <Link to="/badminton-hub" className="flex items-center gap-2.5">
                            <ShuttleLogo className="w-9 h-9" />
                            <div>
                                <div className="text-sm font-extrabold leading-tight text-white">{academy.name}</div>
                                <div className="text-[11px] font-semibold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
                                    GameChanger4U Hub
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="hidden sm:inline-flex rounded-xl border border-white/10 bg-[#060918] p-1">
                            {[
                                { id: 'academy', label: 'Academy Portal', icon: Building2 },
                                { id: 'coach', label: 'Coach Portal', icon: UserCheck },
                                { id: 'player', label: 'Player / Parent', icon: Users },
                            ].map((r) => {
                                const Icon = r.icon;
                                const active = activeRole === r.id;
                                return (
                                    <button
                                        key={r.id}
                                        type="button"
                                        onClick={() => handleRoleChange(r.id)}
                                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition ${active
                                            ? 'bg-gradient-to-r from-orange-500 to-cyan-500 text-slate-950 font-bold shadow'
                                            : 'text-slate-400 hover:text-white'
                                            }`}
                                    >
                                        <Icon className="w-3.5 h-3.5" /> {r.label}
                                    </button>
                                );
                            })}
                        </div>
                        <Link
                            to={`/academies/${academy.id}`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" /> Overview
                        </Link>
                    </div>
                </div>
            </header>

            <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
                <aside className="hidden lg:block w-60 shrink-0">
                    <div className="rounded-2xl border border-white/10 bg-[#0D152B] p-3 shadow-lg space-y-1">
                        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-orange-400">
                            {activeRole === 'academy' ? 'Academy Portal' : activeRole === 'coach' ? 'Coach Portal' : 'Player / Parent'}
                        </div>
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.to}
                                    to={`/academies/${academy.id}/hub/${item.to}`}
                                    end={item.end}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${isActive
                                            ? 'bg-gradient-to-r from-orange-500/20 to-cyan-500/20 border border-cyan-400/40 text-white'
                                            : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                                        }`
                                    }
                                >
                                    <Icon className="w-4 h-4 shrink-0 text-cyan-400" />
                                    <span>{item.label}</span>
                                </NavLink>
                            );
                        })}
                    </div>
                </aside>

                <main className="flex-1 min-w-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}