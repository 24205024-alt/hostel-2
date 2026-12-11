import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Box,
  CalendarCheck,
  QrCode,
  UtensilsCrossed,
  Wrench,
  ShieldCheck,
  ChevronLeft,
  Lock,
  Building2,
} from "lucide-react";
import { useHostel } from "../context/HostelContext";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { role, availableBedsCount, totalBedsCount, tickets } = useHostel();
  const openTicketsCount = tickets.filter((t) => t.status !== "Resolved").length;

  const navItems = [
    {
      to: "/",
      label: "Home & AI Discovery",
      icon: Home,
      badge: `${availableBedsCount}/${totalBedsCount}`,
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      to: "/rooms",
      label: "3D Rooms & Bed Explorer",
      icon: Box,
    },
    {
      to: "/book",
      label: "Smart Booking & Check-In",
      icon: CalendarCheck,
    },
    {
      to: "/my-stay",
      label: "My Stay & Digital Pass",
      icon: QrCode,
    },
    {
      to: "/mess",
      label: "Mess & Daily Menu",
      icon: UtensilsCrossed,
    },
    {
      to: "/support",
      label: "Maintenance & Support",
      icon: Wrench,
      badge: openTicketsCount > 0 ? String(openTicketsCount) : null,
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    },
    {
      to: "/admin",
      label: "Warden / Admin Hub",
      icon: ShieldCheck,
      locked: role === "guest",
    },
  ];

  return (
    <aside
      className={`h-screen sticky top-0 shrink-0 z-40 bg-slate-900 text-slate-100 border-r border-slate-800 flex flex-col transition-all duration-300 ease-in-out select-none ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header + Circular Collapse Toggle */}
      <div className="relative h-16 flex items-center px-4 border-b border-slate-800">
        <div className={`flex items-center gap-3 overflow-hidden ${collapsed ? "mx-auto" : ""}`}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center shrink-0 shadow-lg shadow-teal-500/20">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="whitespace-nowrap">
              <h1 className="text-base font-bold tracking-tight text-white leading-none">
                HavenStay
              </h1>
              <p className="text-[11px] text-slate-400 mt-0.5">Hostel OS v2.0</p>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3.5 top-5 w-7 h-7 rounded-full bg-slate-800 border border-slate-700 text-slate-200 hover:bg-teal-600 hover:border-teal-500 hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <ChevronLeft
            className={`w-4 h-4 transition-transform duration-300 ${
              collapsed ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>

      {/* Role & Live Status Pill (Expanded) */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-slate-800/80 flex items-center justify-between gap-2">
          <span
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
              role === "admin"
                ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/30"
                : "bg-teal-500/15 text-teal-300 border-teal-500/30"
            }`}
          >
            {role === "admin" ? "Warden / Admin" : "Guest / Resident"}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
        </div>
      )}

      {/* 7 Structured Navigation Items */}
      <nav className="flex-1 py-3 px-2.5 space-y-1 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-teal-500/20 to-indigo-500/10 text-white border border-teal-500/30 shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/70 border border-transparent"
                } ${collapsed ? "justify-center px-0" : ""}`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && (
                <>
                  <span className="truncate flex-1">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.locked && (
                    <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                </>
              )}
              {collapsed && (
                <span className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl border border-slate-700 z-50">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-800 text-center">
        {collapsed ? (
          <span className="text-[10px] text-slate-500 font-mono">HS</span>
        ) : (
          <p className="text-[11px] text-slate-500">
            {availableBedsCount} beds open • Real-time Sync
          </p>
        )}
      </div>
    </aside>
  );
}
