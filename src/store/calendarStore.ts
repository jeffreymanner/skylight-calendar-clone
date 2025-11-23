import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CalendarEvent = {
    id: string;
    title: string;
    date: string; // ISO string
    startTime?: string;
    endTime?: string;
    color: string; // e.g., 'blue', 'red', 'green' for different family members
    description?: string;
};

interface CalendarState {
    events: CalendarEvent[];
    addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
    removeEvent: (id: string) => void;
    updateEvent: (id: string, event: Partial<CalendarEvent>) => void;
}

export const useCalendarStore = create<CalendarState>()(
    persist(
        (set) => ({
            events: [],
            addEvent: (event) =>
                set((state) => ({
                    events: [
                        ...state.events,
                        { ...event, id: Math.random().toString(36).substr(2, 9) },
                    ],
                })),
            removeEvent: (id) =>
                set((state) => ({
                    events: state.events.filter((e) => e.id !== id),
                })),
            updateEvent: (id, updatedEvent) =>
                set((state) => ({
                    events: state.events.map((e) =>
                        e.id === id ? { ...e, ...updatedEvent } : e
                    ),
                })),
        }),
        {
            name: 'calendar-storage',
        }
    )
);
