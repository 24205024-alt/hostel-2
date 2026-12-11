import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wind, Lock, BedDouble, ArrowRight, Eye, Sparkles, CheckCircle2 } from "lucide-react";
import { useHostel } from "../context/HostelContext";

const CAMERA_PRESETS = {
  isometric: {
    label: "3D Isometric View",
    transform: "rotateX(48deg) rotateZ(-30deg) scale(0.94)",
  },
  top: {
    label: "Top Floorplan View",
    transform: "rotateX(72deg) rotateZ(0deg) scale(0.95)",
  },
  front: {
    label: "Front Bunk View",
    transform: "rotateX(14deg) rotateZ(0deg) scale(1.02)",
  },
};

function Bed3DCard({ bed, isSelected, onSelect, isAdmin }) {
  const isAvailable = bed.status === "available";
  const isUpper = bed.bunkType.toLowerCase().includes("upper");

  return (
    <button
      type="button"
      onClick={() => onSelect(bed.id)}
      style={{
        transform: isUpper ? "translateZ(42px)" : "translateZ(8px)",
      }}
      className={`pointer-events-auto group relative w-full text-left p-3 rounded-xl border-2 transition-all duration-300 preserve-3d cursor-pointer ${
        isSelected
          ? "bg-gradient-to-br from-teal-500/25 to-indigo-500/25 border-indigo-500 shadow-lg shadow-indigo-500/30 ring-2 ring-teal-400"
          : isAvailable
          ? "bg-emerald-500/15 border-emerald-500/70 hover:bg-emerald-500/25 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/25"
          : "bg-slate-200/90 border-slate-300 text-slate-600 hover:border-slate-400"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-tight text-slate-900">
          {bed.id}
        </span>
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            isSelected
              ? "bg-indigo-600 text-white"
              : isAvailable
              ? "bg-emerald-600 text-white"
              : "bg-slate-500 text-white"
          }`}
        >
          {isSelected ? "Selected" : isAvailable ? "Available" : "Occupied"}
        </span>
      </div>

      <p className="text-[11px] font-medium text-slate-700 mt-1">
        {bed.bunkType}
      </p>

      {isAvailable ? (
        <p className="text-xs font-bold text-emerald-700 mt-1.5">
          ₹{bed.monthlyPrice.toLocaleString()}/mo{" "}
          <span className="font-normal text-slate-500">
            (₹{bed.nightlyPrice}/night)
          </span>
        </p>
      ) : (
        <div className="mt-1.5 text-[11px] text-slate-500">
          <span>{isAdmin && bed.resident ? bed.resident : "Occupied"}</span>
        </div>
      )}
    </button>
  );
}

export default function Room3DViewer() {
  const navigate = useNavigate();
  const { rooms, selectedBedId, setSelectedBedId, role } = useHostel();
  const [activeRoomId, setActiveRoomId] = useState(rooms[0]?.id || "101");
  const [camera, setCamera] = useState("isometric");

  const activeRoom = rooms.find((r) => r.id === activeRoomId) || rooms[0];
  const selectedBed = rooms
    .flatMap((r) =>
      r.beds.map((b) => ({
        ...b,
        roomNumber: r.number,
        roomType: r.type,
        ac: r.ac,
        windowView: r.windowView,
      }))
    )
    .find((b) => b.id === selectedBedId);

  const leftBeds = activeRoom.beds.filter((b) => b.position.startsWith("left"));
  const rightBeds = activeRoom.beds.filter((b) => b.position.startsWith("right"));

  return (
    <div className="space-y-6">
      {/* Room Selector & Camera Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {rooms.map((room) => {
            const openCount = room.beds.filter((b) => b.status === "available").length;
            return (
              <button
                key={room.id}
                onClick={() => setActiveRoomId(room.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  activeRoom.id === room.id
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100"
                }`}
              >
                Room {room.number} • {openCount} open
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-slate-400" />
          {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => setCamera(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                camera === key
                  ? "bg-teal-600 text-white border-teal-600"
                  : "bg-white text-slate-600 border-stone-200 hover:bg-stone-50"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-6 sm:p-10 overflow-hidden border border-slate-700 shadow-xl min-h-[440px] flex flex-col items-center justify-center">
        {/* Room Info Pill */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 text-white px-3.5 py-1.5 rounded-full text-xs">
          <span className="font-bold">Room {activeRoom.number}</span>
          <span className="text-slate-300">• {activeRoom.type}</span>
          {activeRoom.ac ? (
            <span className="flex items-center gap-1 text-teal-300 font-medium">
              <Wind className="w-3.5 h-3.5" /> AC
            </span>
          ) : (
            <span className="text-amber-300 font-medium">Non-AC</span>
          )}
        </div>

        {/* 3D Room Floorplan */}
        <div className="perspective-1200 w-full max-w-2xl flex items-center justify-center py-8">
          <div
            style={{ transform: CAMERA_PRESETS[camera].transform }}
            className="preserve-3d transition-transform duration-500 ease-out w-full bg-slate-100/95 rounded-2xl border-4 border-slate-300 shadow-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-5"
          >
            {/* Left Bunk / Bed Column */}
            <div className="space-y-3 preserve-3d">
              <div className="pointer-events-none text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Zone A
              </div>
              {leftBeds.map((bed) => (
                <Bed3DCard
                  key={bed.id}
                  bed={bed}
                  isSelected={selectedBedId === bed.id}
                  onSelect={setSelectedBedId}
                  isAdmin={role === "admin"}
                />
              ))}
            </div>

            {/* Center Room Amenities (decorative, pointer-events-none) */}
            <div className="pointer-events-none flex flex-col justify-between items-center py-2 px-3 rounded-xl bg-stone-200/60 border border-stone-300/80 text-center">
              <div className="w-full py-1.5 px-2 rounded-lg bg-sky-100 border border-sky-200 text-sky-800 text-[11px] font-semibold">
                Window: {activeRoom.windowView}
              </div>

              <div className="my-4 space-y-2 w-full">
                <div className="py-2 px-3 rounded-lg bg-white border border-stone-200 text-[11px] font-medium text-slate-600 shadow-xs">
                  Study Desks & Chairs
                </div>
                <div className="py-2 px-3 rounded-lg bg-white border border-stone-200 text-[11px] font-medium text-slate-600 shadow-xs flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3 text-slate-400" /> Personal Lockers
                </div>
              </div>

              <div className="text-[10px] font-semibold text-slate-500">
                {activeRoom.ac ? "Split AC Unit Active" : "Ceiling Fan + Cross-Vent"}
              </div>
            </div>

            {/* Right Bunk / Bed Column */}
            <div className="space-y-3 preserve-3d">
              <div className="pointer-events-none text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Zone B
              </div>
              {rightBeds.map((bed) => (
                <Bed3DCard
                  key={bed.id}
                  bed={bed}
                  isSelected={selectedBedId === bed.id}
                  onSelect={setSelectedBedId}
                  isAdmin={role === "admin"}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3D Selected Bed Inspector Card */}
      {selectedBed && (
        <div className="sticky bottom-4 z-20 backdrop-blur-md bg-white/95 border border-teal-200 shadow-xl rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
              <BedDouble className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  {selectedBed.id} — {selectedBed.bunkType}
                </h4>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  Room {selectedBed.roomNumber} ({selectedBed.ac ? "AC" : "Non-AC"})
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    selectedBed.status === "available"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {selectedBed.status === "available" ? "Available" : "Occupied"}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                {selectedBed.roomType} • {selectedBed.windowView} • Study Desk, Locker & High-Speed Wi-Fi
              </p>
              {selectedBed.status === "available" ? (
                <p className="text-xs font-bold text-emerald-700 mt-1">
                  ₹{selectedBed.monthlyPrice.toLocaleString()}/month (₹{selectedBed.nightlyPrice}/night)
                </p>
              ) : (
                <p className="text-xs text-slate-500 mt-1">
                  {role === "admin" && selectedBed.resident
                    ? `Occupied by ${selectedBed.resident} • Checkout: ${selectedBed.checkout}`
                    : "This bed is currently occupied."}
                </p>
              )}
            </div>
          </div>

          {selectedBed.status === "available" ? (
            <button
              onClick={() => navigate("/book")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white text-sm font-semibold shadow-md hover:opacity-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book This Bed</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-3.5 py-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
              <span>Unavailable for Booking</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
