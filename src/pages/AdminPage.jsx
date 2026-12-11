import { useState } from "react";
import { Lock, ShieldCheck, Sparkles, Users, BedDouble, IndianRupee, Wrench } from "lucide-react";
import { useHostel } from "../context/HostelContext";
import { getHostelCoPilotReply } from "../services/aiService";

const STAFF_OPTIONS = [
  "Unassigned",
  "Ramesh - Plumber",
  "Suresh - Electrician",
  "Housekeeping Team",
  "IT Support",
];

export default function AdminPage() {
  const {
    role,
    setRole,
    rooms,
    availableBedsCount,
    totalBedsCount,
    messMenu,
    tickets,
    updateTicket,
  } = useHostel();
  const [briefing, setBriefing] = useState("");
  const [loading, setLoading] = useState(false);
  const [ticketFilter, setTicketFilter] = useState("All");
  const [noteDrafts, setNoteDrafts] = useState({});

  if (role === "guest") {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200 p-8 text-center shadow-sm space-y-4 mt-8">
        <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Warden / Admin Access Only</h2>
        <p className="text-sm text-slate-500">
          You are currently in Guest / Resident mode. Switch to Warden / Admin to view occupancy KPIs, resident directory, and the maintenance queue.
        </p>
        <button
          onClick={() => setRole("admin")}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
        >
          Switch to Warden / Admin
        </button>
      </div>
    );
  }

  const occupiedBeds = rooms.flatMap((r) =>
    r.beds
      .filter((b) => b.status === "occupied")
      .map((b) => ({ ...b, roomNumber: r.number }))
  );
  const totalDues = occupiedBeds.reduce(
    (sum, b) => sum + (b.rentPaid ? 0 : b.dueAmount || b.monthlyPrice),
    0
  );
  const occupancyPct = Math.round(
    ((totalBedsCount - availableBedsCount) / totalBedsCount) * 100
  );
  const openTicketsCount = tickets.filter((t) => t.status !== "Resolved").length;

  const filteredTickets =
    ticketFilter === "All"
      ? tickets
      : tickets.filter((t) => t.status === ticketFilter);

  const generateBriefing = () => {
    setLoading(true);
    setTimeout(() => {
      const { text } = getHostelCoPilotReply("warden briefing", role, {
        rooms,
        availableBedsCount,
        totalBedsCount,
        messMenu,
        tickets,
      });
      setBriefing(text);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Occupancy Rate</span>
            <BedDouble className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{occupancyPct}%</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {totalBedsCount - availableBedsCount} of {totalBedsCount} beds
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Active Residents</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{occupiedBeds.length}</p>
          <p className="text-xs text-slate-500 mt-0.5">Across {rooms.length} rooms</p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Pending Rent Dues</span>
            <IndianRupee className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold text-rose-600 mt-2">
            ₹{totalDues.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Overdue accounts</p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Open Tickets</span>
            <Wrench className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-amber-600 mt-2">{openTicketsCount}</p>
          <p className="text-xs text-slate-500 mt-0.5">Needs attention</p>
        </div>
      </div>

      {/* AI Daily Briefing */}
      <div className="bg-gradient-to-r from-indigo-50 to-teal-50 rounded-2xl border border-indigo-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            AI Warden Daily Briefing
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Instant operational summary powered by HavenAI.
          </p>
        </div>
        <button
          onClick={generateBriefing}
          disabled={loading}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 cursor-pointer disabled:opacity-60"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{loading ? "Generating..." : "Generate Briefing"}</span>
        </button>
        {briefing && (
          <div className="w-full p-3.5 rounded-xl bg-white border border-indigo-100 text-sm text-slate-700 whitespace-pre-wrap">
            {briefing}
          </div>
        )}
      </div>

      {/* Actionable Warden Maintenance Queue */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-teal-600" />
            Actionable Warden Maintenance Queue
          </h3>
          <div className="flex items-center gap-1.5">
            {["All", "Open", "In Progress", "Resolved"].map((tab) => (
              <button
                key={tab}
                onClick={() => setTicketFilter(tab)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                  ticketFilter === tab
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-stone-50 text-slate-600 border-stone-200 hover:bg-stone-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredTickets.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-xl bg-slate-50 border border-stone-200 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono font-bold text-indigo-600 mr-2">
                    {t.id}
                  </span>
                  <span className="text-sm font-bold text-slate-900">{t.title}</span>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.roomBed} • {t.category} • Priority: {t.priority} • {t.createdAt}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {t.status === "Open" && (
                    <button
                      onClick={() => updateTicket(t.id, { status: "In Progress" })}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 cursor-pointer"
                    >
                      Mark In Progress
                    </button>
                  )}
                  {t.status === "In Progress" && (
                    <button
                      onClick={() => updateTicket(t.id, { status: "Resolved" })}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                    >
                      Mark Resolved
                    </button>
                  )}
                  {t.status === "Resolved" && (
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                      Resolved
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={t.assignedTo || "Unassigned"}
                  onChange={(e) =>
                    updateTicket(t.id, { assignedTo: e.target.value })
                  }
                  className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs font-medium"
                >
                  {STAFF_OPTIONS.map((staff) => (
                    <option key={staff} value={staff}>
                      Assign: {staff}
                    </option>
                  ))}
                </select>

                <div className="flex gap-2">
                  <input
                    value={noteDrafts[t.id] ?? t.wardenNote ?? ""}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))
                    }
                    placeholder="Add Warden Action Note..."
                    className="flex-1 px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateTicket(t.id, {
                        wardenNote: noteDrafts[t.id] ?? t.wardenNote ?? "",
                      })
                    }
                    className="px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resident Directory & Rent Dues Ledger */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 border-b border-stone-200 font-bold text-sm text-slate-900">
          Resident Directory & Rent Ledger
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3">Resident</th>
                <th className="px-5 py-3">Bed</th>
                <th className="px-5 py-3">Checkout</th>
                <th className="px-5 py-3">Rent Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {occupiedBeds.map((b) => (
                <tr key={b.id}>
                  <td className="px-5 py-3 font-medium text-slate-900">{b.resident}</td>
                  <td className="px-5 py-3 text-slate-600">{b.id}</td>
                  <td className="px-5 py-3 text-slate-600">{b.checkout}</td>
                  <td className="px-5 py-3">
                    {b.rentPaid ? (
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                        Paid
                      </span>
                    ) : (
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700">
                        Due ₹{(b.dueAmount || b.monthlyPrice).toLocaleString()}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
