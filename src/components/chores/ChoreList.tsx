"use client";

import { useState } from "react";
import { Plus, Trash2, Star, Check } from "lucide-react";
import { useChoreStore } from "@/store/choreStore";
import { cn } from "@/lib/utils";

export function ChoreList() {
    const { chores, addChore, toggleChore, removeChore } = useChoreStore();
    const [newChoreTitle, setNewChoreTitle] = useState("");
    const [selectedAssignee, setSelectedAssignee] = useState<string>("Kid");

    const assignees = ["Mom", "Dad", "Kid"];

    const handleAddChore = (e: React.FormEvent) => {
        e.preventDefault();
        if (newChoreTitle.trim()) {
            addChore({
                title: newChoreTitle,
                points: 5,
                assignee: selectedAssignee
            });
            setNewChoreTitle("");
        }
    };

    const totalPoints = chores
        .filter((c) => c.completed)
        .reduce((acc, curr) => acc + (curr.points || 0), 0);

    return (
        <div className="flex flex-col h-full bg-gray-50">
            {/* Header with Points */}
            <div className="bg-white p-6 border-b border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-gray-900">Chores</h1>
                    <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-100">
                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-yellow-700">{totalPoints} pts</span>
                    </div>
                </div>

                <form onSubmit={handleAddChore} className="space-y-3">
                    <div className="relative">
                        <input
                            type="text"
                            value={newChoreTitle}
                            onChange={(e) => setNewChoreTitle(e.target.value)}
                            placeholder="Add a new chore..."
                            className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                        />
                        <button
                            type="submit"
                            disabled={!newChoreTitle.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="flex space-x-2 overflow-x-auto pb-1">
                        {assignees.map((person) => (
                            <button
                                key={person}
                                type="button"
                                onClick={() => setSelectedAssignee(person)}
                                className={cn(
                                    "px-3 py-1.5 rounded-full text-sm font-medium transition-colors border",
                                    selectedAssignee === person
                                        ? "bg-blue-100 text-blue-700 border-blue-200"
                                        : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                                )}
                            >
                                {person}
                            </button>
                        ))}
                    </div>
                </form>
            </div>

            {/* Chore List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chores.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">
                        <p>No chores yet. Add one above!</p>
                    </div>
                ) : (
                    chores.map((chore) => (
                        <div
                            key={chore.id}
                            className={cn(
                                "group flex items-center justify-between p-4 bg-white rounded-xl border shadow-sm transition-all",
                                chore.completed ? "border-green-100 bg-green-50/30" : "border-gray-100"
                            )}
                        >
                            <div className="flex items-center space-x-4 flex-1">
                                <button
                                    onClick={() => toggleChore(chore.id)}
                                    className={cn(
                                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                        chore.completed
                                            ? "bg-green-500 border-green-500"
                                            : "border-gray-300 hover:border-blue-400"
                                    )}
                                >
                                    {chore.completed && <Check className="w-4 h-4 text-white" />}
                                </button>
                                <div className="flex flex-col">
                                    <span
                                        className={cn(
                                            "font-medium text-gray-900 transition-all",
                                            chore.completed && "text-gray-400 line-through"
                                        )}
                                    >
                                        {chore.title}
                                    </span>
                                    {chore.assignee && (
                                        <span className="text-xs text-gray-400">
                                            For: {chore.assignee}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                {chore.points && (
                                    <span className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md">
                                        +{chore.points}
                                    </span>
                                )}
                                <button
                                    onClick={() => removeChore(chore.id)}
                                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
