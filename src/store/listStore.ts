import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ListItem = {
    id: string;
    title: string;
    completed: boolean;
    category?: string;
};

interface ListState {
    items: ListItem[];
    addItem: (item: Omit<ListItem, 'id' | 'completed'>) => void;
    toggleItem: (id: string) => void;
    removeItem: (id: string) => void;
}

export const useListStore = create<ListState>()(
    persist(
        (set) => ({
            items: [
                { id: '1', title: 'Milk', completed: false, category: 'Dairy' },
                { id: '2', title: 'Eggs', completed: false, category: 'Dairy' },
                { id: '3', title: 'Bread', completed: true, category: 'Bakery' },
            ],
            addItem: (item) =>
                set((state) => ({
                    items: [
                        ...state.items,
                        { ...item, id: Math.random().toString(36).substr(2, 9), completed: false },
                    ],
                })),
            toggleItem: (id) =>
                set((state) => ({
                    items: state.items.map((i) =>
                        i.id === id ? { ...i, completed: !i.completed } : i
                    ),
                })),
            removeItem: (id) =>
                set((state) => ({
                    items: state.items.filter((i) => i.id !== id),
                })),
        }),
        {
            name: 'list-storage',
        }
    )
);
