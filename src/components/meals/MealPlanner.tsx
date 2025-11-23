"use client";

import { useState, useEffect } from "react";
import { format, startOfWeek, addDays, isSameDay } from "date-fns";
import { Plus, Utensils } from "lucide-react";
import { useMealStore, MealType } from "@/store/mealStore";
import { cn } from "@/lib/utils";

export function MealPlanner() {
    const { meals, addMeal, removeMeal } = useMealStore();
    const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date()));

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedType, setSelectedType] = useState<MealType | null>(null);
    const [mealTitle, setMealTitle] = useState("");
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const weekDays = Array.from({ length: 7 }).map((_, i) =>
        addDays(currentWeekStart, i)
    );

    const openAddModal = (date: Date, type: MealType) => {
        setSelectedDate(date);
        setSelectedType(type);
        setMealTitle("");
        setIsModalOpen(true);
    };

    const handleSaveMeal = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedDate && selectedType && mealTitle.trim()) {
            addMeal({
                date: selectedDate.toISOString(),
                type: selectedType,
                title: mealTitle.trim(),
            });
            setIsModalOpen(false);
        }
    };

    if (!isMounted) {
        return null; // Prevent hydration mismatch
    }

    return (
        <div className="flex flex-col h-full bg-gray-50 relative">
            <div className="bg-white p-4 border-b border-gray-100">
                <h1 className="text-xl font-bold text-gray-900">Meal Plan</h1>
                <p className="text-sm text-gray-500">
                    {format(currentWeekStart, "MMM d")} - {format(addDays(currentWeekStart, 6), "MMM d")}
                </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {weekDays.map((day) => (
                    <div key={day.toString()} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className={cn(
                            "px-4 py-2 border-b border-gray-100 flex justify-between items-center",
                            isSameDay(day, new Date()) ? "bg-blue-50" : "bg-gray-50"
                        )}>
                            <span className="font-semibold text-gray-900">{format(day, "EEEE")}</span>
                            <span className="text-sm text-gray-500">{format(day, "MMM d")}</span>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {(['breakfast', 'lunch', 'dinner'] as MealType[]).map((type) => {
                                const meal = meals.find(
                                    (m) => isSameDay(new Date(m.date), day) && m.type === type
                                );

                                return (
                                    <div key={type} className="p-3 flex items-center group">
                                        <div className="w-20 text-xs font-medium text-gray-400 uppercase tracking-wider">
                                            {type}
                                        </div>
                                        <div className="flex-1">
                                            {meal ? (
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-medium text-gray-900">{meal.title}</span>
                                                    <button
                                                        onClick={() => removeMeal(meal.id)}
                                                        className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        &times;
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => openAddModal(day, type)}
                                                    className="text-sm text-gray-400 hover:text-blue-600 flex items-center space-x-1"
                                                >
                                                    <Plus className="w-3 h-3" />
                                                    <span>Add meal</span>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Meal Modal */}
            {isModalOpen && selectedDate && selectedType && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100]">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">
                            Add {selectedType} for {format(selectedDate, "EEEE")}
                        </h3>
                        <form onSubmit={handleSaveMeal}>
                            <input
                                type="text"
                                value={mealTitle}
                                onChange={(e) => setMealTitle(e.target.value)}
                                placeholder="What's for dinner?"
                                autoFocus
                                className="w-full p-3 rounded-xl border border-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="flex space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-2.5 text-gray-600 font-medium bg-gray-100 rounded-xl hover:bg-gray-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={!mealTitle.trim()}
                                    className="flex-1 py-2.5 text-white font-medium bg-blue-600 rounded-xl hover:bg-blue-700 disabled:opacity-50"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
