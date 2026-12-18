
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useDemoRoleStore = create(
  persist(
    function (set) {
      return {
        role: null,

        setRole: (newRole)=> {
          set({ role: newRole });
        },
      };
    },
    {
      name: "taskflow-demo-role",
    },
  ),
);
