"use client";
import { useEffect, useState } from "react";
import { gas, Task } from "@/lib/gas";

type Props = { memberId: string; memberName: string };

export default function TaskPanel({ memberId, memberName }: Props) {
  const [tasks,    setTasks]   = useState<Task[]>([]);
  const [newTitle, setNew]     = useState("");
  const [loading,  setLoading] = useState(false);

  async function load() {
    const data = await gas.getTasks().catch(() => []);
    setTasks(data);
  }
  useEffect(() => { load(); }, []);

  async function addTask() {
    if (!newTitle.trim()) return;
    setLoading(true);
    await gas.addTask(newTitle, memberId, memberName, memberName).catch(console.error);
    setNew("");
    await load();
    setLoading(false);
  }

  async function toggle(task: Task) {
    const next = task.status === "open" ? "done" : "open";
    await gas.updateTask(task.id, next).catch(console.error);
    await load();
  }

  const open = tasks.filter(t => t.status === "open");
  const done = tasks.filter(t => t.status === "done");

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-500">タスク</h2>
        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
          {open.length}件未完了
        </span>
      </div>

      {/* 進捗バー */}
      {tasks.length > 0 && (
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-teal-400 rounded-full transition-all"
            style={{ width: `${Math.round(done.length / tasks.length * 100)}%` }}
          />
        </div>
      )}

      {/* タスク一覧 */}
      <div className="space-y-1">
        {open.map(t => (
          <div key={t.id} className="flex items-center gap-3 py-2 border-b border-gray-50">
            <button
              onClick={() => toggle(t)}
              className="w-5 h-5 rounded border border-gray-300 flex-shrink-0 flex items-center justify-center hover:border-teal-400 transition-all"
            />
            <span className="text-sm text-gray-800 flex-1">{t.title}</span>
            <span className="text-xs text-gray-400">{t.assignee_name}</span>
          </div>
        ))}
        {done.map(t => (
          <div key={t.id} className="flex items-center gap-3 py-2 border-b border-gray-50 opacity-50">
            <button
              onClick={() => toggle(t)}
              className="w-5 h-5 rounded border border-teal-400 bg-teal-400 flex-shrink-0 flex items-center justify-center"
            >
              <span className="text-white text-xs">✓</span>
            </button>
            <span className="text-sm text-gray-500 line-through flex-1">{t.title}</span>
            <span className="text-xs text-gray-400">{t.assignee_name}</span>
          </div>
        ))}
        {tasks.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">タスクがありません</p>
        )}
      </div>

      {/* 追加フォーム */}
      <div className="flex gap-2 pt-1">
        <input
          value={newTitle}
          onChange={e => setNew(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="新しいタスクを追加..."
          className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
        />
        <button
          onClick={addTask}
          disabled={loading || !newTitle.trim()}
          className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-4 text-sm font-medium disabled:opacity-50 transition-all"
        >
          追加
        </button>
      </div>
    </div>
  );
}