import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Send, Sparkles, Bot, User, BedDouble, Wrench, ArrowRight } from "lucide-react";
import { useHostel } from "../context/HostelContext";
import { getHostelCoPilotReply } from "../services/aiService";

export default function AICoPilotDrawer() {
  const navigate = useNavigate();
  const {
    aiDrawerOpen,
    setAiDrawerOpen,
    role,
    rooms,
    availableBedsCount,
    totalBedsCount,
    messMenu,
    tickets,
    addTicket,
    setSelectedBedId,
  } = useHostel();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        'Hi! I\'m HavenAI. Try asking: "non-ac rooms", "ac rooms", "mess menu", "wifi password", or report an issue like "water heater not working".',
    },
  ]);

  if (!aiDrawerOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const reply = getHostelCoPilotReply(trimmed, role, {
        rooms,
        availableBedsCount,
        totalBedsCount,
        messMenu,
        tickets,
        addTicket,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: reply.text,
          matchedRooms: reply.matchedRooms,
          ticketCreated: reply.ticketCreated,
        },
      ]);
      setLoading(false);
    }, 400);
  };

  const handleSelectBedFromChat = (bedId, path) => {
    setSelectedBedId(bedId);
    setAiDrawerOpen(false);
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-stone-200 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-gradient-to-r from-teal-50 to-indigo-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-indigo-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">HavenAI Co-Pilot</h3>
              <p className="text-[11px] text-slate-500">
                Instant Local Engine • {role === "admin" ? "Admin Mode" : "Guest Mode"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setAiDrawerOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {m.role === "assistant" && (
                <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-slate-900 text-white rounded-br-sm"
                    : "bg-white border border-stone-200 text-slate-800 rounded-bl-sm shadow-xs"
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>

                {/* Matched Rooms Cards */}
                {m.matchedRooms && m.matchedRooms.length > 0 && (
                  <div className="mt-2.5 space-y-2">
                    {m.matchedRooms.map((room) => (
                      <div
                        key={room.id}
                        className="p-2.5 rounded-xl bg-slate-50 border border-stone-200 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between font-bold text-slate-900">
                          <span>
                            Room {room.number} ({room.ac ? "AC" : "Non-AC"})
                          </span>
                          <span className="text-emerald-700">
                            {room.availableBeds.length} open
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {room.availableBeds.map((bed) => (
                            <button
                              key={bed.id}
                              onClick={() => handleSelectBedFromChat(bed.id, "/rooms")}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 font-medium cursor-pointer"
                            >
                              <BedDouble className="w-3 h-3" />
                              <span>
                                {bed.id} (₹{bed.monthlyPrice})
                              </span>
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            setAiDrawerOpen(false);
                            navigate("/rooms");
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:underline cursor-pointer"
                        >
                          <span>View in 3D / Book</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Ticket Created Confirmation Card */}
                {m.ticketCreated && (
                  <div className="mt-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Wrench className="w-3.5 h-3.5" />
                      <span>Ticket Created</span>
                    </div>
                    <p>
                      {m.ticketCreated.category} • Priority: {m.ticketCreated.priority}
                    </p>
                    <button
                      onClick={() => {
                        setAiDrawerOpen(false);
                        navigate("/support");
                      }}
                      className="text-[11px] font-semibold text-amber-800 underline cursor-pointer"
                    >
                      View in Maintenance & Support →
                    </button>
                  </div>
                )}
              </div>
              {m.role === "user" && (
                <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="text-xs text-slate-400 italic px-2">
              HavenAI is typing...
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="p-3 border-t border-stone-200 bg-white flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Try "non-ac rooms", "mess menu", "wifi"...'
            className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
