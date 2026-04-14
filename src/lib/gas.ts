const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL!;

async function gasPost<T>(action: string, body?: object): Promise<T> {
  const res = await fetch(GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ action, ...body }),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error);
  return json.data as T;
}

export type Member = {
  id: string; name: string; email: string; role: string; color: string;
};
export type AttendanceStatus = {
  member_id: string; member_name: string; type: "checkin" | "checkout";
  location: string; timestamp: string;
};
export type Report = {
  id: string; member_id: string; member_name: string; date: string;
  did: string; will_do: string; memo: string; mood: string;
  location: string; created_at: string;
};
export type Task = {
  id: string; title: string; assignee_id: string; assignee_name: string;
  status: "open" | "done"; created_by: string; created_at: string;
};
export type Shift = {
  id: string; member_id: string; member_name: string;
  date: string; start_time: string; end_time: string;
};

export const gas = {
  checkin:       (member_id: string, member_name: string, location: string) =>
    gasPost("checkin", { member_id, member_name, location }),
  checkout:      (member_id: string, member_name: string, location: string) =>
    gasPost("checkout", { member_id, member_name, location }),
  getStatus:     () => gasPost<AttendanceStatus[]>("get_status"),
  postReport:    (data: Omit<Report, "id" | "date" | "created_at">) =>
    gasPost("post_report", data),
  getReports:    (limit = 20) => gasPost<Report[]>("get_reports", { limit }),
  addTask:       (title: string, assignee_id: string, assignee_name: string, created_by: string) =>
    gasPost("add_task", { title, assignee_id, assignee_name, created_by }),
  getTasks:      () => gasPost<Task[]>("get_tasks"),
  updateTask:    (id: string, status: string) =>
    gasPost("update_task", { id, status }),
  getShifts:     (week?: string) => gasPost<Shift[]>("get_shifts", { week }),
  submitShifts:  (member_id: string, member_name: string, shifts: object[]) =>
    gasPost("submit_shift", { member_id, member_name, shifts }),
  getMembers:    () => gasPost<Member[]>("get_members"),
  upsertMember:  (name: string, email: string, role?: string) =>
    gasPost("upsert_member", { name, email, role }),
};