import { create } from "zustand";
import { persist } from "zustand/middleware";

export function getVisibleTasks(tasks, overrides, deletedIds) {
  const updatedTasks = tasks.map(
    (task) => overrides.find((item) => item.id === task.id) || task,
  );
  const newTasks = overrides.filter(
    (task) => !tasks.some((item) => item.id === task.id),
  );
  return [...updatedTasks, ...newTasks].filter(
    (task) => !deletedIds.includes(task.id),
  );
}

export const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      overrides: [],
      deletedIds: [],

      setTasks: (tasks) => set({ tasks }),

      addTask: (newTask) =>
        set((state) => ({
          overrides: [...state.overrides, newTask],
        })),

      updateTask: (updatedTask) =>
        set((state) => {
          const exists = state.overrides.some(
            (task) => task.id === updatedTask.id,
          );

          return {
            overrides: exists
              ? state.overrides.map((task) =>
                  task.id === updatedTask.id ? updatedTask : task,
                )
              : [...state.overrides, updatedTask],
          };
        }),

      deleteTask: (taskId) =>
        set((state) => ({
          deletedIds: [...state.deletedIds, taskId],
        })),
    }),
    {
      name: "taskflow-tasks",
      partialize: (state) => ({
        overrides: state.overrides,
        deletedIds: state.deletedIds,
      }),
    },
  ),
);
