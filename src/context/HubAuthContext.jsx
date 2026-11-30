import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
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

const mapAcademy = (row) => ({
    id: row.id,
    name: row.name,
    city: row.city,
    tagline: row.tagline,
    badge: row.badge,
    courtsCount: row.courts_count,
    surface: row.surface,
    coachesCount: row.coaches_count,
    studentsCount: row.students_count,
    headCoach: row.head_coach,
    headCoachTitle: row.head_coach_title,
    operatingHours: row.operating_hours,
    contactEmail: row.contact_email,
    contactPhone: row.contact_phone,
    programs: row.programs || [],
    facilities: row.facilities || [],
});

const mapCoach = (row) => ({
    id: row.id,
    academyId: row.academy_id,
    name: row.name,
    role: row.role,
    status: row.status,
    email: row.email,
});

const mapBatch = (row) => ({
    id: row.id,
    academyId: row.academy_id,
    name: row.name,
    category: row.category,
    coachId: row.coach_id,
    coachName: row.coach_name,
    schedule: row.schedule,
    courts: row.courts,
    enrolled: row.enrolled,
    capacity: row.capacity,
    focus: row.focus,
});

const mapPlayer = (row) => ({
    id: row.id,
    academyId: row.academy_id,
    name: row.name,
    age: row.age,
    division: row.division,
    batchId: row.batch_id,
    batchName: row.batch_name,
    assignedCoachId: row.assigned_coach_id,
    parentName: row.parent_name,
    membership: row.membership,
    membershipStatus: row.membership_status,
    renewalDate: row.renewal_date,
    attendanceRate: row.attendance_rate,
    stateRank: row.state_rank,
});

export function HubAuthProvider({ children }) {
    const [academies, setAcademies] = useState(ACADEMIES);
    const [players, setPlayers] = useState(INITIAL_PLAYERS);
    const [batches, setBatches] = useState(INITIAL_BATCHES);
    const [coaches, setCoaches] = useState(INITIAL_COACHES);
    const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
    const [trainingSchedule, setTrainingSchedule] = useState(INITIAL_TRAINING_SCHEDULE);
    const [videos, setVideos] = useState(INITIAL_VIDEOS);
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
    const [activeCoachId, setActiveCoachId] = useState(INITIAL_COACHES[0]?.id || 'coach-arvind');
    const [attendanceByDate, setAttendanceByDate] = useState({});
    const [dbLoading, setDbLoading] = useState(true);

    useEffect(() => {
        async function loadFromSupabase() {
            try {
                const [acadRes, coachRes, batchRes, playerRes] = await Promise.all([
                    supabase.from('academies').select('*'),
                    supabase.from('coaches').select('*'),
                    supabase.from('batches').select('*'),
                    supabase.from('players').select('*'),
                ]);

                if (acadRes.data?.length) setAcademies(acadRes.data.map(mapAcademy));
                if (coachRes.data) setCoaches(coachRes.data.map(mapCoach));
                if (batchRes.data) setBatches(batchRes.data.map(mapBatch));
                if (playerRes.data) setPlayers(playerRes.data.map(mapPlayer));
            } catch (err) {
                console.error('Supabase load error:', err);
            } finally {
                setDbLoading(false);
            }
        }
        loadFromSupabase();
    }, []);

    const registerStudent = async (input, batch) => {
        const newRow = {
            id: `plr-${Date.now()}`,
            academy_id: input.academyId,
            name: input.name,
            age: Number(input.age) || 14,
            division: input.division,
            batch_id: batch.id,
            batch_name: batch.name,
            assigned_coach_id: batch.coachId,
            parent_name: input.parentName || 'Parent Registered',
            membership: input.membership,
            membership_status: 'Active',
            renewal_date: '28 Feb 2027',
            attendance_rate: 100,
            state_rank: 'New Academy Intake',
        };

        const { data, error } = await supabase.from('players').insert(newRow).select().single();
        if (error) throw error;

        const nextEnrolled = Math.min(batch.capacity, batch.enrolled + 1);
        await supabase.from('batches').update({ enrolled: nextEnrolled }).eq('id', batch.id);

        setPlayers((prev) => [mapPlayer(data), ...prev]);
        setBatches((prev) => prev.map((b) => (b.id === batch.id ? { ...b, enrolled: nextEnrolled } : b)));
    };

    const removeStudent = async (player) => {
        const { error } = await supabase.from('players').delete().eq('id', player.id);
        if (error) throw error;
        setPlayers((prev) => prev.filter((p) => p.id !== player.id));
    };

    const createBatch = async (input) => {
        const newRow = {
            id: `batch-${Date.now()}`,
            academy_id: input.academyId,
            name: input.name,
            category: 'Competitive',
            coach_id: input.coach?.id || null,
            coach_name: input.coach?.name || 'Unassigned',
            schedule: 'Mon, Wed, Fri · 05:30 PM – 07:00 PM',
            courts: 'Courts 3 & 4',
            enrolled: 0,
            capacity: 14,
            focus: 'Structured drills & match play',
        };

        const { data, error } = await supabase.from('batches').insert(newRow).select().single();
        if (error) throw error;
        setBatches((prev) => [...prev, mapBatch(data)]);
    };

    const deleteBatch = async (batchId) => {
        const { error } = await supabase.from('batches').delete().eq('id', batchId);
        if (error) throw error;
        setBatches((prev) => prev.filter((b) => b.id !== batchId));
    };

    const createCoach = async (input) => {
        const newRow = {
            id: `coach-${Date.now()}`,
            academy_id: input.academyId,
            name: input.name,
            role: input.role || 'Assistant Coach',
            status: 'Active',
            email: input.email,
        };

        const { data, error } = await supabase.from('coaches').insert(newRow).select().single();
        if (error) throw error;
        const mapped = mapCoach(data);
        setCoaches((prev) => [...prev, mapped]);
        return mapped;
    };

    const assignCoachToBatch = async (batchId, coach) => {
        await supabase.from('batches').update({ coach_id: coach.id, coach_name: coach.name }).eq('id', batchId);
        await supabase.from('players').update({ assigned_coach_id: coach.id }).eq('batch_id', batchId);

        setBatches((prev) =>
            prev.map((b) => (b.id === batchId ? { ...b, coachId: coach.id, coachName: coach.name } : b))
        );
        setPlayers((prev) =>
            prev.map((p) => (p.batchId === batchId ? { ...p, assignedCoachId: coach.id } : p))
        );
    };

    const getAcademy = (academyId) => academies.find((a) => a.id === academyId) || academies[0];
    const getAcademyPlayers = (academyId) => players.filter((p) => p.academyId === academyId);
    const getAcademyBatches = (academyId) => batches.filter((b) => b.academyId === academyId);
    const getAcademyCoaches = (academyId) => coaches.filter((c) => c.academyId === academyId);

    return (
        <HubAuthContext.Provider
            value={{
                dbLoading,
                academies,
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
                registerStudent,
                removeStudent,
                createBatch,
                deleteBatch,
                createCoach,
                assignCoachToBatch,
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