export type TaskStatus = "Todo" | "In-Progress" | "Done";
export type Task = {
  id: string; // uuid or nanoid
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};
export const seedTasks: Task[] = [
  {
    id: "t1",
    title: "Set up project",
    status: "Done",
    createdAt: "2025-10-20T09:00:00Z",
    updatedAt: "2025-10-20T09:10:00Z",
  },
  {
    id: "t2",
    title: "Design TaskItem UI",
    status: "In-Progress",
    createdAt: "2025-10-21T10:00:00Z",
    updatedAt: "2025-10-21T12:00:00Z",
  },
  {
    id: "t3",
    title: "Implement add task",
    status: "Todo",
    createdAt: "2025-10-22T08:30:00Z",
    updatedAt: "2025-10-22T08:30:00Z",
  },
  {
    id: "t4",
    title: "Search & filter",
    status: "Todo",
    createdAt: "2025-10-22T09:00:00Z",
    updatedAt: "2025-10-22T09:00:00Z",
  },
  {
    id: "t5",
    title: "Edit task flow",
    status: "Todo",
    createdAt: "2025-10-22T09:30:00Z",
    updatedAt: "2025-10-22T09:30:00Z",
  },
];
