import { useLocation } from "react-router-dom";
import { Sparkles, BedDouble, Shield, User } from "lucide-react";
import { useHostel } from "../context/HostelContext";

const ROUTE_TITLES = {
  "/": "Home & AI Discovery",
  "/rooms": "3D Rooms & Bed Explorer",
  "/book": "Smart Booking & Check-In",
  "/my-stay": "My Stay & Digital Pass",
  "/mess": "Mess & Daily Menu",
  "/support": "Maintenance & Support",
  "/admin": "Warden / Admin Hub",
};

export default function Navbar() {
  const { pathname } = useLocation();
  const { role, toggleRole, availableBedsCount, totalBedsCount, setAiDrawerOpen } =
    useHostel();

  const pageTitle = ROUTE_TITLES[pathname] || "HavenStay Hostel";

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/80 border-b border-stone-200 px-6 h-16 flex items-center justify-between gap-4">
      {/* Breadcrumb Title */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs font-medium text-slate-400 hidden sm:inline">
          HavenStay /
        </span>
        <h2 className="text-base sm:text-lg font-semibold text-slate-900 truncate">
          {pageTitle}
        </h2>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        {/* Live Empty-Bed Counter Pill */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
          <BedDouble className="w-3.5 h-3.5" />
          <span>
            {availableBedsCount} / {totalBedsCount} Beds Open
          </span>
        </div>

        {/* Role Switcher Pill */}
        <button
          onClick={toggleRole}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            role === "admin"
              ? "bg-indigo-600 text-white border-indigo-600 shadow-sm hover:bg-indigo-700"
              : "bg-stone-100 text-slate-700 border-stone-300 hover:bg-stone-200"
          }`}
          title="Click to switch between Guest / Resident and Warden / Admin"
        >
          {role === "admin" ? (
            <>
              <Shield className="w-3.5 h-3.5" />
              <span>Warden / Admin</span>
            </>
          ) : (
            <>
              <User className="w-3.5 h-3.5" />
              <span>Guest / Resident</span>
            </>
          )}
        </button>

        {/* Ask AI Co-Pilot Drawer Trigger */}
        <button
          onClick={() => setAiDrawerOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-teal-600 to-indigo-600 text-white text-xs font-semibold shadow-sm hover:shadow-md hover:opacity-95 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI Co-Pilot</span>
        </button>
      </div>
    </header>
  );
}
