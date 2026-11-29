import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HubAuthProvider } from './context/HubAuthContext';
import PublicLayout from './layouts/PublicLayout';
import AcademyHubLayout from './layouts/AcademyHubLayout';
import HubLandingPage from './pages/HubLandingPage';
import AcademyOverviewPage from './pages/AcademyOverviewPage';
import AcademyPortalRoutes from './portals/academy/AcademyPortalRoutes';

export default function App() {
    return (
        <HubAuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Navigate to="/badminton-hub" replace />} />
                    <Route element={<PublicLayout />}>
                        <Route path="/badminton-hub" element={<HubLandingPage />} />
                        <Route path="/academies/:academyId" element={<AcademyOverviewPage />} />
                    </Route>
                    <Route path="/academies/:academyId/hub" element={<AcademyHubLayout />}>
                        <Route index element={<Navigate to="academy" replace />} />
                        <Route path="academy/*" element={<AcademyPortalRoutes />} />
                        <Route path="coach/*" element={<div className="p-6 bg-white rounded-2xl border border-slate-200 text-sm font-semibold">Coach Portal — Coming in Step 6</div>} />
                        <Route path="player/*" element={<div className="p-6 bg-white rounded-2xl border border-slate-200 text-sm font-semibold">Player / Parent Portal — Coming in Step 7</div>} />
                    </Route>
                    <Route path="*" element={<Navigate to="/badminton-hub" replace />} />
                </Routes>
            </BrowserRouter>
        </HubAuthProvider>
    );
}