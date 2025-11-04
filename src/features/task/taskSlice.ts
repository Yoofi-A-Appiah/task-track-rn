import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import type { Task, TaskStatus } from "./types";
import { seedTasks } from "./types";
export type TasksState = {
  items: Task[];
  search: string;
  filter: TaskStatus | "All";
};
const initialState: TasksState = {
  items: seedTasks,
  search: "",
  filter: "All",
};
const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setSearch: (s, a: PayloadAction<string>) => {
      s.search = a.payload;
    },
    setFilter: (s, a: PayloadAction<TasksState["filter"]>) => {
      s.filter = a.payload;
    },
    addTask: {
      reducer: (s, a: PayloadAction<Task>) => {
        s.items.unshift(a.payload);
      },
      prepare: (
        title: string,
        status: TaskStatus = "Todo",
        description?: string
      ) => ({
        payload: {
          id: nanoid(),
          title,
          description,
          status,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        } as Task,
      }),
    },
    updateTask: (s, a: PayloadAction<Partial<Task> & { id: string }>) => {
      const i = s.items.findIndex((t) => t.id === a.payload.id);
      if (i >= 0)
        s.items[i] = {
          ...s.items[i],
          ...a.payload,
          updatedAt: new Date().toISOString(),
        } as Task;
    },
    deleteTask: (s, a: PayloadAction<string>) => {
      s.items = s.items.filter((t) => t.id !== a.payload);
    },
  },
});
export const { setSearch, setFilter, addTask, updateTask, deleteTask } =
  tasksSlice.actions;
export default tasksSlice.reducer;
