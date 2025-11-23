"use client";

import { useState } from "react";
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths,
    parseISO,
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useCalendarStore } from "@/store/calendarStore";
import { cn } from "@/lib/utils";

export function CalendarView() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const { events, addEvent } = useCalendarStore();

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const days = eachDayOfInterval({
        start: startDate,
        end: endDate,
    });

    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    const selectedDateEvents = events.filter((event) =>
        isSameDay(parseISO(event.date), selectedDate)
    );

    const handleAddEvent = () => {
        const title = prompt("Enter event title:");
        if (title) {
            addEvent({
                title,
                date: selectedDate.toISOString(),
                color: "blue", // Default color for now
                startTime: "12:00",
            });
        }
    };

    return (
        <div className="flex flex-col h-full bg-white">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">
                    {format(currentDate, "MMMM yyyy")}
                </h2>
                <div className="flex space-x-2">
                    <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full">
                        <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full">
                        <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Days Header */}
            <div className="grid grid-cols-7 border-b border-gray-100">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="py-2 text-center text-xs font-medium text-gray-400">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 flex-1 auto-rows-fr bg-gray-50">
                {days.map((day, dayIdx) => {
                    const dayEvents = events.filter((event) =>
                        isSameDay(parseISO(event.date), day)
                    );

                    return (
                        <div
                            key={day.toString()}
                            onClick={() => setSelectedDate(day)}
                            className={cn(
                                "min-h-[80px] border-b border-r border-gray-100 p-1 relative bg-white cursor-pointer transition-colors",
                                !isSameMonth(day, monthStart) && "bg-gray-50 text-gray-400",
                                isSameDay(day, selectedDate) && "bg-blue-50"
                            )}
                        >
                            <span
                                className={cn(
                                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                                    isSameDay(day, new Date()) && "bg-blue-600 text-white"
                                )}
                            >
                                {format(day, "d")}
                            </span>
                            <div className="mt-1 space-y-1">
                                {dayEvents.slice(0, 3).map((event) => (
                                    <div
                                        key={event.id}
                                        className="text-[10px] px-1 py-0.5 rounded truncate text-white"
                                        style={{ backgroundColor: event.color === 'blue' ? '#3b82f6' : event.color }}
                                    >
                                        {event.title}
                                    </div>
                                ))}
                                {dayEvents.length > 3 && (
                                    <div className="text-[10px] text-gray-400 pl-1">
                                        +{dayEvents.length - 3} more
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Selected Day View (Bottom Sheet style) */}
            <div className="border-t border-gray-200 bg-white p-4 h-1/3 overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-gray-900">
                        {format(selectedDate, "EEEE, MMMM d")}
                    </h3>
                    <button
                        onClick={handleAddEvent}
                        className="flex items-center space-x-1 text-blue-600 text-sm font-medium"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Event</span>
                    </button>
                </div>
                <div className="space-y-3">
                    {selectedDateEvents.length === 0 ? (
                        <p className="text-gray-400 text-sm text-center py-4">No events scheduled</p>
                    ) : (
                        selectedDateEvents.map((event) => (
                            <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                                <div>
                                    <p className="font-medium text-gray-900">{event.title}</p>
                                    {event.startTime && (
                                        <p className="text-xs text-gray-500">{event.startTime}</p>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
