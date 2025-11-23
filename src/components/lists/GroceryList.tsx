"use client";

import { useState } from "react";
import { Plus, Trash2, ShoppingCart, Check } from "lucide-react";
import { useListStore } from "@/store/listStore";
import { cn } from "@/lib/utils";

export function GroceryList() {
    const { items, addItem, toggleItem, removeItem } = useListStore();
    const [newItemTitle, setNewItemTitle] = useState("");

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (newItemTitle.trim()) {
            addItem({ title: newItemTitle, category: "General" });
            setNewItemTitle("");
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <div className="bg-white p-6 border-b border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-gray-900">Grocery List</h1>
                    <div className="bg-blue-50 p-2 rounded-full">
                        <ShoppingCart className="w-5 h-5 text-blue-600" />
                    </div>
                </div>

                <form onSubmit={handleAddItem} className="relative">
                    <input
                        type="text"
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        placeholder="Add item..."
                        className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                    />
                    <button
                        type="submit"
                        disabled={!newItemTitle.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </form>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {items.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">
                        <p>List is empty.</p>
                    </div>
                ) : (
                    items.map((item) => (
                        <div
                            key={item.id}
                            className={cn(
                                "group flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm transition-all",
                                item.completed ? "border-gray-100 bg-gray-50" : "border-gray-100"
                            )}
                        >
                            <div className="flex items-center space-x-3 flex-1">
                                <button
                                    onClick={() => toggleItem(item.id)}
                                    className={cn(
                                        "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                        item.completed
                                            ? "bg-gray-400 border-gray-400"
                                            : "border-gray-300 hover:border-blue-400"
                                    )}
                                >
                                    {item.completed && <Check className="w-3 h-3 text-white" />}
                                </button>
                                <span
                                    className={cn(
                                        "text-gray-900 transition-all",
                                        item.completed && "text-gray-400 line-through"
                                    )}
                                >
                                    {item.title}
                                </span>
                            </div>

                            <button
                                onClick={() => removeItem(item.id)}
                                className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
