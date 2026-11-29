import { Link, Outlet } from 'react-router-dom';
import { ShuttleLogo } from '../components/Charts';

export default function PublicLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center">
                    <Link to="/badminton-hub" className="flex items-center gap-2.5">
                        <ShuttleLogo className="w-9 h-9" />
                        <div>
                            <div className="text-base font-extrabold text-slate-900 leading-none">Badminton Hub</div>
                            <div className="text-[11px] font-medium text-emerald-700 mt-0.5">
                                Academy Operations &amp; Athlete Network
                            </div>
                        </div>
                    </Link>
                </div>
            </header>
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}