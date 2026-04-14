"use client";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import PunchPanel  from "@/components/PunchPanel";
import ReportPanel from "@/components/ReportPanel";
import ReportList  from "@/components/ReportList";
import StatusPanel from "@/components/StatusPanel";
import TaskPanel   from "@/components/TaskPanel";
import ShiftPanel  from "@/components/ShiftPanel";
import NoticePanel from "@/components/NoticePanel";

const TABS = [
  { key: "home",   label: "ホーム" },
  { key: "punch",  label: "打刻" },
  { key: "report", label: "日報" },
  { key: "task",   label: "タスク" },
  { key: "shift",  label: "シフト" },
  { key: "notice", label: "お知らせ" },
] as const;
type TabKey = typeof TABS[number]["key"];

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("home");
  const [loc] = useState("office");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  if (status === "loading" || !session?.user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <span className="text-4xl animate-pulse">🏯</span>
      </div>
    );
  }

  const user = {
    id:   (session.user as any).id ?? session.user.email ?? "unknown",
    name: session.user.name ?? "メンバー",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <span className="text-2xl">🏯</span>
        <div>
          <p className="text-sm font-medium text-gray-800">bublys のつどい</p>
          <p className="text-xs text-gray-400">内部管理システム</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {session.user.image && (
            <img src={session.user.image} className="w-7 h-7 rounded-full" alt="" />
          )}
          <span className="text-xs text-gray-500">{user.name}</span>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-xs text-gray-400 hover:text-gray-600 ml-1"
          >
            ログアウト
          </button>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-100 px-2 flex overflow-x-auto sticky top-14 z-10">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-all border-b-2 flex-shrink-0 ${
              tab === t.key
                ? "border-orange-500 text-orange-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-4">
        {tab === "home"   && <><StatusPanel /><ReportList /><NoticePanel /></>}
        {tab === "punch"  && <PunchPanel  memberId={user.id} memberName={user.name} />}
        {tab === "report" && <><ReportPanel memberId={user.id} memberName={user.name} location={loc} /><ReportList /></>}
        {tab === "task"   && <TaskPanel   memberId={user.id} memberName={user.name} />}
        {tab === "shift"  && <ShiftPanel  memberId={user.id} memberName={user.name} />}
        {tab === "notice" && <NoticePanel />}
      </main>
    </div>
  );
}