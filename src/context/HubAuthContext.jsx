import { createContext, useContext, useState } from 'react';
import {
    ACADEMIES,
    INITIAL_BATCHES,
    INITIAL_BOOKINGS,
    INITIAL_COACHES,
    INITIAL_NOTIFICATIONS,
    INITIAL_PLAYERS,
    INITIAL_TRAINING_SCHEDULE,
    INITIAL_VIDEOS,
} from '../data/badmintonData';

const HubAuthContext = createContext(null);

export function HubAuthProvider({ children }) {
    const [players, setPlayers] = useState(INITIAL_PLAYERS);
    const [batches, setBatches] = useState(INITIAL_BATCHES);
    const [coaches, setCoaches] = useState(INITIAL_COACHES);
    const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
    const [trainingSchedule, setTrainingSchedule] = useState(INITIAL_TRAINING_SCHEDULE);
    const [videos, setVideos] = useState(INITIAL_VIDEOS);
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
    const [activeCoachId, setActiveCoachId] = useState(INITIAL_COACHES[0]?.id || 'coach-arvind');
    const [attendanceByDate, setAttendanceByDate] = useState(() => {
        const initial = {};
        INITIAL_PLAYERS.forEach((p, idx) => {
            initial[p.id] = idx === 2 ? 'Late' : 'Present';
        });
        return { '2026-11-28': initial };
    });

    const getAcademy = (academyId) =>
        ACADEMIES.find((a) => a.id === academyId) || ACADEMIES[0];

    const getAcademyPlayers = (academyId) =>
        players.filter((p) => p.academyId === academyId);

    const getAcademyBatches = (academyId) =>
        batches.filter((b) => b.academyId === academyId);

    const getAcademyCoaches = (academyId) =>
        coaches.filter((c) => c.academyId === academyId);

    return (
        <HubAuthContext.Provider
            value={{
                academies: ACADEMIES,
                getAcademy,
                getAcademyPlayers,
                getAcademyBatches,
                getAcademyCoaches,
                players,
                setPlayers,
                batches,
                setBatches,
                coaches,
                setCoaches,
                bookings,
                setBookings,
                trainingSchedule,
                setTrainingSchedule,
                videos,
                setVideos,
                notifications,
                setNotifications,
                activeCoachId,
                setActiveCoachId,
                attendanceByDate,
                setAttendanceByDate,
            }}
        >
            {children}
        </HubAuthContext.Provider>
    );
}

export function useHubAuth() {
    const ctx = useContext(HubAuthContext);
    if (!ctx) throw new Error('useHubAuth must be used inside HubAuthProvider');
    return ctx;
}