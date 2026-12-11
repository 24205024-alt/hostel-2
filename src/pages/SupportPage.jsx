import { useState } from "react";
import { Wrench, Plus, MessageSquare, UserCheck } from "lucide-react";
import { useHostel } from "../context/HostelContext";

const CATEGORIES = [
  "Plumbing",
  "Electrical",
  "AC / Cooling",
  "Wi-Fi / Network",
  "Housekeeping",
  "Furniture",
];

const URGENCIES = ["Low", "Medium", "High"];

export default function SupportPage() {
  const { rooms, tickets, addTicket } = useHostel();
  const roomBedOptions = rooms.flatMap((r) =>
    r.beds.map((b) => `Room ${r.number} - Bed ${b.id}`)
  );

  const [roomBed, setRoomBed] = useState(roomBedOptions[0] || "Room 101 - Bed 101-A1");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    addTicket({
      title: description.trim(),
      roomBed,
      category,
      priority,
    });
    setDescription("");
  };

  const getProgressWidth = (status) => {
    if (status === "Resolved") return "w-full bg-emerald-500";
    if (status === "In Progress") return "w-2/3 bg-amber-500";
    return "w-1/3 bg-rose-500";
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Raise a New Issue Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Wrench className="w-4 h-4 text-teal-600" />
          Raise a New Maintenance Issue
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Room & Bed
            </label>
            <select
              value={roomBed}
              onChange={(e) => setRoomBed(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
            >
              {roomBedOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Urgency
          </label>
          <div className="flex items-center gap-2.5">
            {URGENCIES.map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setPriority(u)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  priority === u
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Problem Description
          </label>
          <textarea
            required
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue clearly..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
          />
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white text-sm font-semibold hover:opacity-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Submit Ticket
        </button>
      </form>

      {/* Live Resident Ticket Tracker */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">
          Live Resident Ticket Tracker ({tickets.length})
        </h3>
        {tickets.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-indigo-600">
                  {t.id}
                </span>
                <h4 className="text-sm font-bold text-slate-900">{t.title}</h4>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                  t.status === "Resolved"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : t.status === "In Progress"
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-rose-50 text-rose-700 border-rose-200"
                }`}
              >
                {t.status}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              {t.roomBed} • {t.category} • Urgency:{" "}
              <span className="font-semibold text-slate-700">{t.priority}</span> •{" "}
              {t.createdAt}
            </p>

            {/* Visual Progress Bar */}
            <div className="space-y-1">
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${getProgressWidth(
                    t.status
                  )}`}
                />
              </div>
              <div className="flex justify-between text-[10px] font-medium text-slate-400">
                <span>Open</span>
                <span>In Progress</span>
                <span>Resolved</span>
              </div>
            </div>

            {/* Staff & Warden Remarks */}
            {(t.assignedTo !== "Unassigned" || t.wardenNote) && (
              <div className="p-3 rounded-xl bg-slate-50 border border-stone-200 text-xs space-y-1">
                {t.assignedTo && t.assignedTo !== "Unassigned" && (
                  <p className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-teal-600" />
                    Assigned Staff: {t.assignedTo}
                  </p>
                )}
                {t.wardenNote && (
                  <p className="text-slate-600 flex items-start gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                    <span>Warden Note: {t.wardenNote}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
