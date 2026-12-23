import type { DayPlan } from "../types";
const PLAN_URL = `${import.meta.env.BASE_URL}data/current-day.json`;
export async function fetchPlan(): Promise<DayPlan> {
  const response = await fetch(`${PLAN_URL}?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Could not load daily plan (${response.status})`);
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !("tasks" in data) || !Array.isArray((data as DayPlan).tasks)) throw new Error("The daily plan JSON has an invalid format.");
  return data as DayPlan;
}
