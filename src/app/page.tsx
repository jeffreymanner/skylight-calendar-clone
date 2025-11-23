import Image from "next/image";

export default function Home() {
  const today = new Date();
  const dateString = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">Good Morning!</h1>
        <p className="text-gray-500">{dateString}</p>
      </div>

      {/* Today's Overview Card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
        <h2 className="font-semibold text-lg">Today's Schedule</h2>
        <div className="space-y-3">
          <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
            <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center text-2xl shadow-sm">
              ⚽️
            </div>
            <div>
              <p className="font-bold text-blue-900">Soccer Practice</p>
              <p className="text-sm text-blue-700">4:00 PM - 5:30 PM</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-3 bg-purple-50 rounded-xl border border-purple-100">
            <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center text-2xl shadow-sm">
              🎹
            </div>
            <div>
              <p className="font-bold text-purple-900">Piano Lesson</p>
              <p className="text-sm text-purple-700">6:00 PM - 7:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chores Preview */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-lg">Chores</h2>
          <span className="text-sm text-green-600 font-medium">2/5 Done</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-xl">
              🧹
            </div>
            <span className="text-gray-600 font-medium">Empty Dishwasher</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-xl">
              🛏️
            </div>
            <span className="text-gray-400 line-through font-medium">Make Bed</span>
          </div>
        </div>
      </div>

      {/* Dinner Plan */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-lg mb-2">Dinner Tonight</h2>
        <div className="flex items-center space-x-3 text-gray-700">
          <span className="text-2xl">🍝</span>
          <span className="font-medium">Spaghetti Bolognese</span>
        </div>
      </div>
    </div>
  );
}
