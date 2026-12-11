import { useState } from "react";
import { UtensilsCrossed, Star, Flame, Leaf, Clock, Info } from "lucide-react";
import { useHostel } from "../context/HostelContext";

const MEALS_DATA = [
  {
    key: "breakfast",
    label: "Breakfast",
    timing: "7:30 – 9:30 AM",
    dishes: [
      { name: "Masala Dosa", diet: "Veg", calories: "320 kcal", protein: "8g", spice: "Medium", ingredients: ["Rice batter", "Spiced potato", "Curry leaves", "Coconut chutney"], allergens: "None" },
      { name: "Idli & Sambar", diet: "Veg", calories: "240 kcal", protein: "9g", spice: "Mild", ingredients: ["Steamed rice cakes", "Toor dal", "Drumsticks", "Tamarind"], allergens: "None" },
      { name: "Aloo Paratha", diet: "Veg", calories: "380 kcal", protein: "9g", spice: "Medium", ingredients: ["Whole wheat", "Mashed potato", "Coriander", "Butter"], allergens: "Gluten, Dairy" },
      { name: "Poha", diet: "Veg", calories: "210 kcal", protein: "5g", spice: "Mild", ingredients: ["Flattened rice", "Peanuts", "Turmeric", "Lemon"], allergens: "Peanuts" },
      { name: "Upma", diet: "Veg", calories: "230 kcal", protein: "6g", spice: "Mild", ingredients: ["Semolina", "Mustard seeds", "Carrots", "Peas"], allergens: "Gluten" },
      { name: "Bread Omelette", diet: "Egg", calories: "310 kcal", protein: "16g", spice: "Medium", ingredients: ["2 Eggs", "Whole wheat bread", "Onion", "Black pepper"], allergens: "Eggs, Gluten" },
      { name: "Filter Coffee / Tea", diet: "Veg", calories: "90 kcal", protein: "3g", spice: "None", ingredients: ["Milk", "Coffee decoction / Tea leaves", "Sugar"], allergens: "Dairy" },
    ],
  },
  {
    key: "lunch",
    label: "Lunch",
    timing: "12:30 – 2:30 PM",
    dishes: [
      { name: "Jeera Rice", diet: "Veg", calories: "260 kcal", protein: "5g", spice: "Mild", ingredients: ["Basmati rice", "Cumin seeds", "Ghee"], allergens: "Dairy" },
      { name: "Dal Tadka", diet: "Veg", calories: "220 kcal", protein: "12g", spice: "Medium", ingredients: ["Yellow lentils", "Garlic", "Cumin", "Tomatoes"], allergens: "None" },
      { name: "Chapati", diet: "Veg", calories: "160 kcal", protein: "5g", spice: "None", ingredients: ["Whole wheat flour", "Water", "Salt"], allergens: "Gluten" },
      { name: "Paneer Butter Masala", diet: "Veg", calories: "390 kcal", protein: "16g", spice: "Medium", ingredients: ["Cottage cheese", "Tomato puree", "Cashews", "Cream"], allergens: "Dairy, Nuts" },
      { name: "Mix Veg Poriyal", diet: "Veg", calories: "150 kcal", protein: "4g", spice: "Mild", ingredients: ["Beans", "Carrots", "Grated coconut", "Mustard"], allergens: "None" },
      { name: "Curd Rice", diet: "Veg", calories: "240 kcal", protein: "7g", spice: "None", ingredients: ["Steamed rice", "Fresh yogurt", "Pomegranate", "Ginger"], allergens: "Dairy" },
      { name: "Gulab Jamun", diet: "Veg", calories: "280 kcal", protein: "4g", spice: "None", ingredients: ["Khoya", "Cardamom", "Rose water", "Sugar syrup"], allergens: "Dairy, Gluten" },
    ],
  },
  {
    key: "dinner",
    label: "Dinner",
    timing: "7:30 – 9:30 PM",
    dishes: [
      { name: "Veg Biryani", diet: "Veg", calories: "360 kcal", protein: "9g", spice: "Medium", ingredients: ["Basmati rice", "Mixed veggies", "Saffron", "Biryani spices"], allergens: "Dairy" },
      { name: "Raita", diet: "Veg", calories: "95 kcal", protein: "4g", spice: "None", ingredients: ["Yogurt", "Cucumber", "Roasted cumin"], allergens: "Dairy" },
      { name: "Phulka", diet: "Veg", calories: "140 kcal", protein: "4g", spice: "None", ingredients: ["Whole wheat flour", "Water"], allergens: "Gluten" },
      { name: "Dal Fry", diet: "Veg", calories: "210 kcal", protein: "11g", spice: "Medium", ingredients: ["Toor dal", "Onions", "Ginger-garlic", "Ghee"], allergens: "Dairy" },
      { name: "Kadai Mushroom", diet: "Veg", calories: "270 kcal", protein: "8g", spice: "High", ingredients: ["Button mushrooms", "Bell peppers", "Coriander seeds"], allergens: "None" },
      { name: "Tomato Soup", diet: "Veg", calories: "110 kcal", protein: "3g", spice: "Mild", ingredients: ["Ripe tomatoes", "Basil", "Black pepper", "Croutons"], allergens: "Gluten, Dairy" },
      { name: "Fruit Custard", diet: "Veg", calories: "210 kcal", protein: "5g", spice: "None", ingredients: ["Milk", "Vanilla custard", "Apple", "Banana", "Grapes"], allergens: "Dairy" },
    ],
  },
];

export default function MessPage() {
  const { messAttendance, setMessAttendance, messRating, setMessRating } = useHostel();
  const [selectedDish, setSelectedDish] = useState({
    ...MEALS_DATA[0].dishes[0],
    mealLabel: MEALS_DATA[0].label,
    mealTiming: MEALS_DATA[0].timing,
  });

  const toggleMeal = (key) => {
    setMessAttendance((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* 3 Meal Timing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {MEALS_DATA.map((meal) => {
          const attending = messAttendance[meal.key];
          return (
            <div
              key={meal.key}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <UtensilsCrossed className="w-4 h-4 text-teal-600" />
                    {meal.label}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      attending
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {attending ? "Opted In" : "Skipped"}
                  </span>
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                  <Clock className="w-3.5 h-3.5" /> {meal.timing}
                </p>

                {/* 7 Clickable Food Items */}
                <div className="space-y-1.5">
                  {meal.dishes.map((dish, idx) => {
                    const isActive =
                      selectedDish?.name === dish.name &&
                      selectedDish?.mealLabel === meal.label;
                    return (
                      <button
                        key={dish.name}
                        type="button"
                        onClick={() =>
                          setSelectedDish({
                            ...dish,
                            mealLabel: meal.label,
                            mealTiming: meal.timing,
                          })
                        }
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium border transition-all flex items-center justify-between cursor-pointer ${
                          isActive
                            ? "bg-teal-50 border-teal-400 text-teal-900 font-semibold shadow-xs"
                            : "bg-slate-50/70 border-stone-200/80 text-slate-700 hover:bg-stone-100"
                        }`}
                      >
                        <span>
                          {idx + 1}. {dish.name}
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            dish.diet === "Egg"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {dish.diet}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => toggleMeal(meal.key)}
                className={`mt-4 w-full py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  attending
                    ? "bg-slate-900 text-white border-slate-900 hover:bg-slate-800"
                    : "bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100"
                }`}
              >
                {attending ? "Opted In (Click to Skip)" : "Skipped (Click to Opt In)"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Dish Details Inspector Panel */}
      {selectedDish && (
        <div className="bg-white rounded-2xl border border-teal-200 p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-600">
                Dish Details Inspector • {selectedDish.mealLabel} ({selectedDish.mealTiming})
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                {selectedDish.name}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Leaf className="w-3.5 h-3.5" /> {selectedDish.diet}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                <Flame className="w-3.5 h-3.5" /> Spice: {selectedDish.spice}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-stone-200">
              <p className="text-xs text-slate-500">Nutrition</p>
              <p className="font-bold text-slate-900 mt-1">
                {selectedDish.calories} • {selectedDish.protein} Protein
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-stone-200">
              <p className="text-xs text-slate-500">Key Ingredients</p>
              <p className="font-medium text-slate-800 mt-1 text-xs">
                {selectedDish.ingredients.join(", ")}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-stone-200">
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> Allergen Info
              </p>
              <p className="font-semibold text-rose-700 mt-1 text-xs">
                {selectedDish.allergens}
              </p>
            </div>
          </div>
        </div>
      )}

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
