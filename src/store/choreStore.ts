import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Chore = {
    id: string;
    title: string;
    completed: boolean;
    assignedTo?: string;
    assignee?: string; // 'Mom', 'Dad', 'Kid'
    points?: number;
};

interface ChoreState {
    chores: Chore[];
    addChore: (chore: Omit<Chore, 'id' | 'completed'>) => void;
    toggleChore: (id: string) => void;
    removeChore: (id: string) => void;
}

export const useChoreStore = create<ChoreState>()(
    persist(
        (set) => ({
            chores: [
                { id: '1', title: 'Make Bed', completed: false, points: 5 },
                { id: '2', title: 'Empty Dishwasher', completed: false, points: 10 },
                { id: '3', title: 'Feed Dog', completed: true, points: 5 },
            ],
            addChore: (chore) =>
                set((state) => ({
                    chores: [
                        ...state.chores,
                        { ...chore, id: Math.random().toString(36).substr(2, 9), completed: false },
                    ],
                })),
            toggleChore: (id) =>
                set((state) => ({
                    chores: state.chores.map((c) =>
                        c.id === id ? { ...c, completed: !c.completed } : c
                    ),
                })),
            removeChore: (id) =>
                set((state) => ({
                    chores: state.chores.filter((c) => c.id !== id),
                })),
        }),
        {
            name: 'chore-storage',
        }
    )
);
