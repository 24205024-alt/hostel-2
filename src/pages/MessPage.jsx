import { UtensilsCrossed, Star } from "lucide-react";
import { useHostel } from "../context/HostelContext";

export default function MessPage() {
  const { messMenu, messAttendance, setMessAttendance, messRating, setMessRating } =
    useHostel();

  const meals = [
    { key: "breakfast", label: "Breakfast", items: messMenu.breakfast },
    { key: "lunch", label: "Lunch", items: messMenu.lunch },
    { key: "dinner", label: "Dinner", items: messMenu.dinner },
  ];

  const toggleMeal = (key) => {
    setMessAttendance((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {meals.map((meal) => {
          const attending = messAttendance[meal.key];
          return (
            <div
              key={meal.key}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <UtensilsCrossed className="w-4 h-4 text-teal-600" />
                    {meal.label}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      attending
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {attending ? "Opted In" : "Skipped"}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{meal.items}</p>
              </div>

              <button
                onClick={() => toggleMeal(meal.key)}
                className={`mt-4 w-full py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  attending
                    ? "bg-slate-900 text-white border-slate-900 hover:bg-slate-800"
                    : "bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100"
                }`}
              >
                {attending ? "Skip Meal" : "Mark Attending"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Food Rating */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Rate Today&apos;s Mess Quality</h3>
          <p className="text-xs text-slate-500">Your feedback helps the kitchen team.</p>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setMessRating(star)}
              className="p-1 cursor-pointer"
            >
              <Star
                className={`w-6 h-6 ${
                  star <= messRating
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-300"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
