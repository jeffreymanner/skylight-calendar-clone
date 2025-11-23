import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type Meal = {
    id: string;
    date: string; // ISO string
    type: MealType;
    title: string;
    description?: string;
};

interface MealState {
    meals: Meal[];
    addMeal: (meal: Omit<Meal, 'id'>) => void;
    removeMeal: (id: string) => void;
    updateMeal: (id: string, meal: Partial<Meal>) => void;
}

export const useMealStore = create<MealState>()(
    persist(
        (set) => ({
            meals: [],
            addMeal: (meal) =>
                set((state) => ({
                    meals: [
                        ...state.meals,
                        { ...meal, id: Math.random().toString(36).substr(2, 9) },
                    ],
                })),
            removeMeal: (id) =>
                set((state) => ({
                    meals: state.meals.filter((m) => m.id !== id),
                })),
            updateMeal: (id, updatedMeal) =>
                set((state) => ({
                    meals: state.meals.map((m) =>
                        m.id === id ? { ...m, ...updatedMeal } : m
                    ),
                })),
        }),
        {
            name: 'meal-storage',
        }
    )
);
