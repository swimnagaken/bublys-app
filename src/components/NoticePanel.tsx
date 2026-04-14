"use client";
import { useState } from "react";

type Notice = {
  id: string; title: string; author: string; body: string;
  important: boolean; created_at: string;
};

// 後でGASのnoticesシートに移行する
const INITIAL: Notice[] = [
  { id:"1", title:"来週の全体MTGは木曜18時〜", author:"石井 雅文", body:"場所はミライエ長岡 会議室A。オンライン参加もOK。", important:true,  created_at:"2026-04-12" },
  { id:"2", title:"法人口座の書類が届いています", author:"石井 雅文", body:"屋敷の棚に置いてあります。確認をお願いします。", important:false, created_at:"2026-04-11" },
  { id:"3", title:"屋敷の合鍵を作りました",     author:"石井 雅文", body:"必要な方は石井まで声をかけてください。",             important:false, created_at:"2026-04-08" },
];

export default function NoticePanel() {
  const [notices, setNotices] = useState<Notice[]>(INITIAL);
  const [open,    setOpen]    = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", important: false });

  function addNotice() {
    if (!form.title.trim()) return;
    const n: Notice = {
      id: Date.now().toString(),
      title: form.title, body: form.body,
      author: "自分", important: form.important,
      created_at: new Date().toISOString().slice(0, 10),
    };
    setNotices([n, ...notices]);
    setForm({ title: "", body: "", important: false });
    setShowForm(false);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-gray-500">お知らせ</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-xs bg-orange-50 text-orange-600 px-3 py-1 rounded-full hover:bg-orange-100 transition-all"
        >
          ＋ 投稿
        </button>
      </div>

      {showForm && (
        <div className="mb-4 p-3 bg-gray-50 rounded-xl space-y-2">
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="タイトル"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
          />
          <textarea
            value={form.body}
            onChange={e => setForm({ ...form, body: e.target.value })}
            placeholder="内容（省略可）"
            rows={2}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-orange-400"
          />
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="imp"
              checked={form.important}
              onChange={e => setForm({ ...form, important: e.target.checked })}
              className="accent-orange-500"
            />
            <label htmlFor="imp" className="text-xs text-gray-500">重要</label>
            <button onClick={addNotice} className="ml-auto bg-orange-500 text-white rounded-lg px-4 py-1.5 text-xs font-medium">
              投稿する
            </button>
          </div>
        </div>
      )}

      <div className="space-y-1">
        {notices.map(n => (
          <div key={n.id}>
            <button
              className="w-full text-left py-3 border-b border-gray-50 last:border-0"
              onClick={() => setOpen(open === n.id ? null : n.id)}
            >
              <div className="flex items-start gap-2">
                {n.important && (
                  <span className="mt-0.5 text-xs bg-orange-50 text-orange-700 px-1.5 py-0.5 rounded font-medium flex-shrink-0">重要</span>
                )}
                <span className="text-sm font-medium text-gray-800 flex-1 text-left">{n.title}</span>
                <span className="text-gray-300 text-xs flex-shrink-0">{open === n.id ? "▲" : "▼"}</span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5 pl-0.5">{n.author} · {n.created_at}</p>
            </button>
            {open === n.id && n.body && (
              <div className="px-2 pb-3 text-sm text-gray-600 leading-relaxed">{n.body}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}