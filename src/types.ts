export type Availability = { type: "always" } | { type: "event"; label?: string } | { type: "dependencies" };
export interface Task { id: string; title: string; description?: string; category?: string; priority?: "high" | "medium" | "low"; dependencies?: string[]; availability?: Availability; }
export interface DayPlan { date: string; title: string; subtitle?: string; updatedAt?: string; tasks: Task[]; }
