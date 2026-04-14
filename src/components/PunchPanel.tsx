"use client";
import { useState } from "react";
import { gas } from "@/lib/gas";

const LOCATIONS = [
  { key: "office", label: "オフィス(屋敷)", icon: "🏯" },
  { key: "home",   label: "自宅",           icon: "🏠" },
  { key: "mirai",  label: "ミライエ",       icon: "🏢" },
  { key: "other",  label: "その他",         icon: "📍" },
];

type Props = { memberId: string; memberName: string };

export default function PunchPanel({ memberId, memberName }: Props) {
  const [loc, setLoc]         = useState("office");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function punch(type: "checkin" | "checkout") {
    setLoading(true);
    try {
      if (type === "checkin") {
        await gas.checkin(memberId, memberName, loc);
        setMessage("出勤しました！");
      } else {
        await gas.checkout(memberId, memberName, loc);
        setMessage("退勤しました。お疲れさまでした！");
      }
    } catch (e: any) {
      setMessage("エラー: " + e.message);
    }
    setLoading(false);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <h2 className="text-sm font-medium text-gray-500 mb-4">勤務場所</h2>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {LOCATIONS.map(l => (
          <button
            key={l.key}
            onClick={() => setLoc(l.key)}
            className={`p-3 rounded-xl border text-sm transition-all ${
              loc === l.key
                ? "bg-orange-50 border-orange-400 text-orange-800 font-medium"
                : "bg-gray-50 border-gray-200 text-gray-700"
            }`}
          >
            <span className="block text-xl mb-1">{l.icon}</span>
            {l.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => punch("checkin")}
          disabled={loading}
          className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl py-3 text-sm font-medium transition-all disabled:opacity-50"
        >
          出勤する
        </button>
        <button
          onClick={() => punch("checkout")}
          disabled={loading}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-3 text-sm font-medium transition-all disabled:opacity-50"
        >
          退勤する
        </button>
      </div>
      {message && (
        <p className="mt-3 text-sm text-center text-teal-700 font-medium">{message}</p>
      )}
    </div>
  );
}