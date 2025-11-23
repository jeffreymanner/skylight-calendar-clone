import { Bell, Settings } from "lucide-react";

export function TopBar() {
    return (
        <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 h-14 z-50 px-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                    FM
                </div>
                <span className="font-semibold text-gray-900">Family</span>
            </div>
            <div className="flex items-center space-x-4">
                <button className="text-gray-500 hover:text-gray-900">
                    <Bell className="w-5 h-5" />
                </button>
                <button className="text-gray-500 hover:text-gray-900">
                    <Settings className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
}
