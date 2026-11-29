import { Route, Routes } from 'react-router-dom';
import StudentRegistration from './StudentRegistration';
import BatchManagement from './BatchManagement';
import CoachAllocation from './CoachAllocation';

export default function AcademyPortalRoutes() {
    return (
        <Routes>
            <Route index element={<StudentRegistration />} />
            <Route path="batches" element={<BatchManagement />} />
            <Route path="coaches" element={<CoachAllocation />} />
            <Route path="attendance" element={<div className="p-6 bg-white rounded-2xl border border-slate-200 text-sm">Attendance Tracking — Coming in Step 5B</div>} />
            <Route path="memberships" element={<div className="p-6 bg-white rounded-2xl border border-slate-200 text-sm">Membership Management — Coming in Step 5B</div>} />
            <Route path="schedule" element={<div className="p-6 bg-white rounded-2xl border border-slate-200 text-sm">Training Schedule — Coming in Step 5B</div>} />
            <Route path="bookings" element={<div className="p-6 bg-white rounded-2xl border border-slate-200 text-sm">Smart Booking Management — Coming in Step 5B</div>} />
        </Routes>
    );
}