import { useState } from "react";
import { QrCode, Wifi, Copy, Check, CreditCard } from "lucide-react";
import { useHostel } from "../context/HostelContext";

export default function MyStayPage() {
  const { activeStay } = useHostel();
  const [copied, setCopied] = useState(false);

  const copyWifi = () => {
    navigator.clipboard?.writeText(activeStay.wifiPass);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {/* Digital QR Gate Pass */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl flex flex-col items-center text-center justify-between">
        <div className="w-full flex items-center justify-between text-xs text-slate-300">
          <span>DIGITAL GATE PASS</span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
            ACTIVE
          </span>
        </div>

        <div className="my-6 p-5 bg-white rounded-2xl text-slate-900 shadow-lg">
          <QrCode className="w-32 h-32" />
        </div>

        <div>
          <h2 className="text-lg font-bold">{activeStay.residentName}</h2>
          <p className="text-sm text-teal-300 font-medium mt-0.5">
            Bed {activeStay.bedId} • Room {activeStay.roomNumber}
          </p>
          <p className="text-xs text-slate-400 font-mono mt-2">
            Pass ID: {activeStay.gateCode}
          </p>
        </div>
      </div>

      {/* Wi-Fi & Fee Status */}
      <div className="space-y-4">
        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-3">
            <Wifi className="w-4 h-4 text-teal-600" />
            Hostel High-Speed Wi-Fi
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-stone-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Network: {activeStay.wifiSsid}</p>
              <p className="text-sm font-mono font-bold text-slate-900 mt-0.5">
                {activeStay.wifiPass}
              </p>
            </div>
            <button
              onClick={copyWifi}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-3">
            <CreditCard className="w-4 h-4 text-indigo-600" />
            Fee & Mess Plan Status
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Fee Status</span>
              <span className="font-semibold text-emerald-600">{activeStay.feeStatus}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Mess Plan</span>
              <span className="font-medium text-slate-900">{activeStay.messPlan}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
