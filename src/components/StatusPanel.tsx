"use client";
import { useEffect, useState } from "react";
import { gas, AttendanceStatus } from "@/lib/gas";

const LOC_LABEL: Record<string, string> = {
  office: "オフィス(屋敷)", home: "自宅", mirai: "ミライエ", other: "その他",
};
const LOC_COLOR: Record<string, string> = {
  office: "bg-orange-50 text-orange-800",
  home:   "bg-teal-50 text-teal-800",
  mirai:  "bg-blue-50 text-blue-800",
  other:  "bg-gray-100 text-gray-700",
};

export default function StatusPanel() {
  const [status, setStatus] = useState<AttendanceStatus[]>([]);

  useEffect(() => {
    gas.getStatus().then(setStatus).catch(console.error);
  }, []);

  const online = status.filter(s => s.type === "checkin");

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-gray-500">現在の出勤状況</h2>
        <span className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full font-medium">
          {online.length}人出勤中
        </span>
      </div>
      {status.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">読み込み中...</p>
      ) : (
        <div className="space-y-2">
          {status.map(s => (
            <div key={s.member_id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.type === "checkin" ? "bg-green-400" : "bg-gray-300"}`} />
              <span className="text-sm font-medium text-gray-800 flex-1">{s.member_name}</span>
              {s.type === "checkin" && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${LOC_COLOR[s.location] ?? "bg-gray-100 text-gray-600"}`}>
                  {LOC_LABEL[s.location] ?? s.location}
                </span>
              )}
              {s.type === "checkout" && (
                <span className="text-xs text-gray-400">退勤済</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}