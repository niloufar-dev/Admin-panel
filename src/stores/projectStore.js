import { create } from "zustand";
import { persist } from "zustand/middleware";

export function getVisibleProjects(projects, overrides, deletedIds) {
  const updatedProjects = projects.map(
    (project) =>
      overrides.find((item) => item.id === project.id) || project
  );

  const newProjects = overrides.filter(
    (project) => !projects.some((item) => item.id === project.id)
  );

  return [...updatedProjects, ...newProjects].filter(
    (project) => !deletedIds.includes(project.id)
  );
}

export const useProjectStore = create(
  persist(
    (set) => ({
      projects: [],
      overrides: [],
      deletedIds: [],
      setProjects: (projects) => set({ projects }),
///////////////////////////////////////////////////////
  updateProject: (updatedProject) =>
  set((state) => {
    const exists = state.overrides.some(
      (project) => project.id === updatedProject.id
    );

    return {
      overrides: exists
        ? state.overrides.map((project) =>
            project.id === updatedProject.id ? updatedProject : project
          )
        : [...state.overrides, updatedProject],
    };
  }),

/////////////////////////////////////////////////////
addProject: (newProject) =>
  set((state) => ({
    overrides: [...state.overrides, newProject],
  })),
/////////////////////////////////////////////////////
  deleteProject: (projectId) =>
  set((state) => ({
    deletedIds: [...state.deletedIds, projectId],
  })),
    }),
    {
      name: "taskflow-projects",
      partialize: (state) => ({
         overrides: state.overrides,
         deletedIds: state.deletedIds,
  
}),
    }
  )
);