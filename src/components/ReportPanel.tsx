"use client";
import { useState } from "react";
import { gas } from "@/lib/gas";

const MOODS = ["😞", "😐", "😊", "🔥"];

type Props = { memberId: string; memberName: string; location: string };

export default function ReportPanel({ memberId, memberName, location }: Props) {
  const [did,    setDid]    = useState("");
  const [willDo, setWillDo] = useState("");
  const [memo,   setMemo]   = useState("");
  const [mood,   setMood]   = useState("😊");
  const [sent,   setSent]   = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!did.trim()) return;
    setLoading(true);
    try {
      await gas.postReport({ member_id: memberId, member_name: memberName, did, will_do: willDo, memo, mood, location, reactions: "" } as any);
      setSent(true);
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  if (sent) return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
      <p className="text-2xl mb-2">✅</p>
      <p className="text-sm font-medium text-gray-700">日報を送信しました</p>
      <p className="text-xs text-gray-400 mt-1">Discordの #bublys-log に通知されました</p>
      <button onClick={() => setSent(false)} className="mt-4 text-xs text-orange-500 underline">もう一度書く</button>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
      <h2 className="text-sm font-medium text-gray-500">日報を書く</h2>
      {[
        { label: "今日やったこと *", value: did, set: setDid, rows: 3 },
        { label: "明日やること",     value: willDo, set: setWillDo, rows: 2 },
        { label: "所感・気になること", value: memo, set: setMemo, rows: 2 },
      ].map(f => (
        <div key={f.label}>
          <label className="text-xs text-gray-400 mb-1 block">{f.label}</label>
          <textarea
            rows={f.rows}
            value={f.value}
            onChange={e => f.set(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:border-orange-400"
          />
        </div>
      ))}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">今日の調子</label>
        <div className="flex gap-2">
          {MOODS.map(m => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`flex-1 py-2 rounded-xl border text-lg transition-all ${
                mood === m ? "border-orange-400 bg-orange-50" : "border-gray-200 bg-gray-50"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={submit}
        disabled={loading || !did.trim()}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-xl py-3 text-sm font-medium transition-all disabled:opacity-50"
      >
        {loading ? "送信中..." : "日報を送信"}
      </button>
    </div>
  );
}