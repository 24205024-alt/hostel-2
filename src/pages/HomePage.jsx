import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, BedDouble, ArrowRight, Search, Building2 } from "lucide-react";
import { useHostel } from "../context/HostelContext";
import { getHostelCoPilotReply } from "../services/aiService";

export default function HomePage() {
  const navigate = useNavigate();
  const { rooms, availableBedsCount, totalBedsCount, role, messMenu, tickets } =
    useHostel();
  const [query, setQuery] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFind = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const { text, matchedRooms } = getHostelCoPilotReply(query, role, {
        rooms,
        availableBedsCount,
        totalBedsCount,
        messMenu,
        tickets,
      });
      const summary = matchedRooms?.length
        ? `${text} ${matchedRooms
            .map(
              (r) =>
                `Room ${r.number} (${r.ac ? "AC" : "Non-AC"}): ${r.availableBeds
                  .map((b) => `${b.id} ₹${b.monthlyPrice}/mo`)
                  .join(", ")}`
            )
            .join(" | ")}`
        : text;
      setAiResult(summary);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 mb-3">
              <Building2 className="w-3.5 h-3.5" /> HavenStay Smart Hostel
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Find your ideal bunk in seconds.
            </h1>
            <p className="text-slate-300 text-sm mt-2">
              Explore live 3D room layouts, reserve beds with AI auto-fill, and manage your stay from one unified dashboard.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-center min-w-[160px]">
            <p className="text-xs text-slate-300">Live Availability</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">
              {availableBedsCount}
              <span className="text-base font-medium text-slate-300">
                /{totalBedsCount}
              </span>
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Beds Open Now</p>
          </div>
        </div>

        {/* AI Natural-Language Room Finder */}
        <form onSubmit={handleFind} className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Try: "AC lower bunk under ₹7000" or "quiet single bed"'
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/95 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? "Searching..." : "AI Room Finder"}</span>
          </button>
        </form>

        {aiResult && (
          <div className="mt-4 p-4 rounded-xl bg-white/10 border border-white/15 text-sm text-slate-100">
            {aiResult}
          </div>
        )}
      </div>

      {/* Quick Room Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rooms.map((room) => {
          const open = room.beds.filter((b) => b.status === "available").length;
          return (
            <div
              key={room.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">Room {room.number}</h3>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      open > 0
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {open} Open
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {room.type} • {room.floor}
                </p>
              </div>
              <button
                onClick={() => navigate("/rooms")}
                className="mt-4 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                <BedDouble className="w-3.5 h-3.5" />
                <span>Inspect in 3D</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
