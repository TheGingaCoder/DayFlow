import type { Task } from "../types";
export type TaskState = "available" | "locked" | "complete" | "waiting";
export function getTaskState(task: Task, completed: Set<string>): TaskState {
  if (completed.has(task.id)) return "complete";
  const availability = task.availability ?? { type: "always" as const };
  if (availability.type === "event") return "waiting";
  if ((task.dependencies ?? []).some((id) => !completed.has(id))) return "locked";
  return "available";
}
export function getProgress(tasks: Task[], completed: Set<string>) {
  const total = tasks.length; const done = tasks.filter((task) => completed.has(task.id)).length;
  return { total, done, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}
