import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, CheckCircle2, CalendarCheck } from "lucide-react";
import { useHostel } from "../context/HostelContext";

export default function BookPage() {
  const navigate = useNavigate();
  const { rooms, selectedBedId, setSelectedBedId, bookBed } = useHostel();
  const availableBeds = rooms.flatMap((r) =>
    r.beds
      .filter((b) => b.status === "available")
      .map((b) => ({ ...b, roomNumber: r.number }))
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [messPlan, setMessPlan] = useState("Standard 3-Meal Plan (₹3,200/mo)");
  const [checkoutDate, setCheckoutDate] = useState("2027-06-30");
  const [confirmed, setConfirmed] = useState(false);

  const handleAIAutoFill = () => {
    setFullName("Nafees Ahmed");
    setPhone("+91 98765 43210");
    setIdNumber("AADHAAR-4829-9104");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedBedId) return;
    bookBed(selectedBedId, { fullName, phone, idNumber, messPlan, checkoutDate });
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl border border-emerald-200 p-8 text-center shadow-sm space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Booking Confirmed!</h2>
        <p className="text-sm text-slate-600">
          Bed <span className="font-bold text-slate-900">{selectedBedId}</span> is now reserved for{" "}
          <span className="font-semibold">{fullName}</span>. Your Digital Gate Pass is ready.
        </p>
        <button
          onClick={() => navigate("/my-stay")}
          className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 cursor-pointer"
        >
          View Digital Gate Pass
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-teal-600" />
            Smart Booking & Check-In
          </h1>
          <p className="text-xs text-slate-500">
            Reserve your selected 3D bed and choose a mess plan.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAIAutoFill}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold hover:bg-indigo-100 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI ID Auto-Fill
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Select Available Bed
          </label>
          <select
            value={selectedBedId}
            onChange={(e) => setSelectedBedId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
          >
            {availableBeds.map((b) => (
              <option key={b.id} value={b.id}>
                {b.id} — Room {b.roomNumber} ({b.bunkType}) • ₹{b.monthlyPrice}/mo
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter resident name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Phone Number
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Govt ID / College ID
            </label>
            <input
              required
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              placeholder="Aadhaar / Passport / Student ID"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Expected Checkout
            </label>
            <input
              type="date"
              value={checkoutDate}
              onChange={(e) => setCheckoutDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Mess Plan
          </label>
          <select
            value={messPlan}
            onChange={(e) => setMessPlan(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
          >
            <option>Standard 3-Meal Plan (₹3,200/mo)</option>
            <option>Breakfast & Dinner Only (₹2,400/mo)</option>
            <option>No Mess Plan (Pay-per-meal)</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-semibold text-sm shadow-md hover:opacity-95 cursor-pointer"
        >
          Confirm Reservation & Generate Pass
        </button>
      </form>
    </div>
  );
}
