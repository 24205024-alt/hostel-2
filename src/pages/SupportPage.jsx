import { useState } from "react";
import { Wrench, Sparkles, Plus } from "lucide-react";
import { useHostel } from "../context/HostelContext";

function autoTriage(text) {
  const q = text.toLowerCase();
  if (q.includes("ac") || q.includes("cool") || q.includes("fan")) {
    return { category: "HVAC / Cooling", priority: "High" };
  }
  if (q.includes("wifi") || q.includes("internet") || q.includes("network")) {
    return { category: "Network / IT", priority: "High" };
  }
  if (q.includes("water") || q.includes("leak") || q.includes("pipe")) {
    return { category: "Plumbing", priority: "High" };
  }
  return { category: "General Maintenance", priority: "Medium" };
}

export default function SupportPage() {
  const { tickets, addTicket, cycleTicketStatus } = useHostel();
  const [title, setTitle] = useState("");
  const [room, setRoom] = useState("101");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const { category, priority } = autoTriage(title);
    addTicket({ title: title.trim(), room, category, priority });
    setTitle("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-teal-600" />
            Report an Issue (AI Auto-Triage)
          </h2>
          <span className="text-[11px] font-medium text-indigo-600 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Auto-assigns Category & Priority
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Describe the issue (e.g., AC not cooling, Wi-Fi slow)..."
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
          />
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
          >
            <option value="101">Room 101</option>
            <option value="102">Room 102</option>
            <option value="201">Room 201</option>
          </select>
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Submit
          </button>
        </div>
      </form>

      {/* Ticket List */}
      <div className="space-y-3">
        {tickets.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-400">{t.id}</span>
                <h3 className="text-sm font-bold text-slate-900">{t.title}</h3>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Room {t.room} • {t.category} • Priority:{" "}
                <span className="font-semibold text-slate-700">{t.priority}</span> •{" "}
                {t.createdAt}
              </p>
            </div>

            <button
              onClick={() => cycleTicketStatus(t.id)}
              title="Click to advance status: Open → In Progress → Resolved"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                t.status === "Resolved"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : t.status === "In Progress"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-rose-50 text-rose-700 border-rose-200"
              }`}
            >
              {t.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
