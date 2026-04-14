"use client";
import { useEffect, useState } from "react";
import { gas, Report } from "@/lib/gas";

const LOC: Record<string, string> = {
  office: "オフィス(屋敷)", home: "自宅", mirai: "ミライエ", other: "その他",
};

export default function ReportList() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    gas.getReports(10).then(setReports).catch(console.error);
  }, []);

  if (reports.length === 0) return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <p className="text-sm text-gray-400 text-center py-4">日報がまだありません</p>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
      <h2 className="text-sm font-medium text-gray-500">チームの日報</h2>
      {reports.map(r => (
        <div key={r.id} className="p-3 bg-gray-50 rounded-xl space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xs flex items-center justify-center font-medium flex-shrink-0">
              {r.member_name[0]}
            </div>
            <span className="text-sm font-medium text-gray-800">{r.member_name}</span>
            <span className="text-xs text-gray-400">{r.date}</span>
            <span className="ml-auto text-sm">{r.mood}</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed pl-8">
            <span className="font-medium text-gray-600">やったこと: </span>{r.did}
          </p>
          {r.will_do && (
            <p className="text-xs text-gray-500 leading-relaxed pl-8">
              <span className="font-medium text-gray-600">明日: </span>{r.will_do}
            </p>
          )}
          <p className="text-xs text-gray-400 pl-8">{LOC[r.location] ?? r.location}</p>
        </div>
      ))}
    </div>
  );
}