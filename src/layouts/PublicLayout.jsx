import { Link, Outlet } from 'react-router-dom';
import { ShuttleLogo } from '../components/Charts';

export default function PublicLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-[#060918] text-slate-100">
            <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090F24]/90 backdrop-blur-md">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/badminton-hub" className="flex items-center gap-3">
                        <ShuttleLogo className="w-10 h-10" />
                        <div>
                            <div className="text-base font-extrabold tracking-tight leading-none bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent">
                                GameChanger4U
                            </div>
                            <div className="text-[11px] font-medium text-slate-400 mt-0.5">
                                Badminton Hub · Academy Network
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