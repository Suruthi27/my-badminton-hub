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
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen((v) => !v)}
                            className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-700"
                        >
                            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                        </button>
                        <Link to="/badminton-hub" className="flex items-center gap-2.5">
                            <ShuttleLogo className="w-8 h-8" />
                            <div>
                                <div className="text-sm font-extrabold leading-tight">{academy.name}</div>
                                <div className="text-[11px] font-medium text-emerald-700">Dedicated Academy Hub</div>
                            </div>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="hidden sm:inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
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
                                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${active ? 'bg-emerald-800 text-white' : 'text-slate-600'
                                            }`}
                                    >
                                        <Icon className="w-3.5 h-3.5" /> {r.label}
                                    </button>
                                );
                            })}
                        </div>
                        <Link
                            to={`/academies/${academy.id}`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" /> Overview
                        </Link>
                    </div>
                </div>
            </header>

            <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
                <aside className="hidden lg:block w-60 shrink-0">
                    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm space-y-1">
                        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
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
                                        `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold ${isActive ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:bg-slate-100'
                                        }`
                                    }
                                >
                                    <Icon className="w-4 h-4 shrink-0" />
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