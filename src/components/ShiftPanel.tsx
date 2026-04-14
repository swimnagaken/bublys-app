"use client";
import { useEffect, useState } from "react";
import { gas, Shift } from "@/lib/gas";

const MEMBERS = ["永江 健太郎", "石井 将文", "山田 暉", "金子　拓朗"];
const DAYS = ["月", "火", "水", "木", "金", "土", "日"];

function getWeekDates() {
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
}

type Props = { memberId: string; memberName: string };

export default function ShiftPanel({ memberId, memberName }: Props) {
  const [shifts,  setShifts]  = useState<Shift[]>([]);
  const weekDates = getWeekDates();
  const weekStr   = weekDates[0].slice(0, 7);

  useEffect(() => {
    gas.getShifts(weekStr).then(setShifts).catch(console.error);
  }, []);

  function getShift(name: string, date: string) {
    return shifts.find(s => s.member_name === name && s.date === date);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <h2 className="text-sm font-medium text-gray-500 mb-4">
        今週のシフト（{weekDates[0].slice(5).replace("-", "/")}〜{weekDates[6].slice(5).replace("-", "/")}）
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left py-2 pr-2 text-gray-400 font-medium w-16">名前</th>
              {DAYS.map((d, i) => (
                <th
                  key={d}
                  className={`text-center py-2 font-medium w-12 ${
                    i >= 5 ? "text-red-400" : "text-gray-500"
                  }`}
                >
                  {d}<br />
                  <span className="text-gray-400 font-normal">{weekDates[i].slice(8)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MEMBERS.map(name => (
              <tr key={name} className="border-t border-gray-50">
                <td className="py-2 pr-2 text-gray-700 font-medium whitespace-nowrap">
                  {name.split(" ")[0]}
                </td>
                {weekDates.map(date => {
                  const s = getShift(name, date);
                  return (
                    <td key={date} className="py-1 text-center">
                      {s ? (
                        <span className="inline-block bg-teal-50 text-teal-700 rounded px-1 py-0.5 leading-tight">
                          {s.start_time}–<br />{s.end_time}
                        </span>
                      ) : (
                        <span className="text-gray-200">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 mb-2">来週のシフト希望を提出</p>
        <button
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-2.5 text-sm font-medium transition-all"
          onClick={() => alert("シフト提出フォームは近日実装予定です")}
        >
          希望シフトを提出する
        </button>
      </div>
    </div>
  );
}