import { create } from "zustand";
import { persist } from "zustand/middleware";


export function getVisibleMembers(members, overrides, deletedIds) {
  const newMembers = overrides.filter((item) =>
    members.every((member) => member.id !== item.id)
  );

  return [...members, ...newMembers].filter(
    (member) => !deletedIds.includes(member.id)
  );
}

export const useMemberStore = create(
  persist(
    (set) => ({
      members: [],
      overrides: [],
      deletedIds: [],

      setMembers: (members) => set({ members }),

      addMember: (member) =>
        set((state) => ({
          overrides: [...state.overrides, member],
        })),

      deleteMember: (id) =>
        set((state) => ({
          deletedIds: [...state.deletedIds, id],
          overrides: state.overrides.filter((member) => member.id !== id),
        })),
    }),
    {
      name: "taskflow-members",
      partialize: (state) => ({
        overrides: state.overrides,
        deletedIds: state.deletedIds,
      }),
    },
  ),
);
