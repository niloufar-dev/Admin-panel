import { FolderKanban, ListChecks, Search } from "lucide-react";
import {
    Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { projectColors } from "@/lib/color";

const statusStyles = {
  todo: { name: "Todo", pill: "bg-slate-100 text-slate-600" },
  "in-progress": { name: "In Progress", pill: "bg-amber-100 text-amber-600" },
  done: { name: "Done", pill: "bg-emerald-100 text-emerald-600" },
};

const projectStatusNames = {
  planning: "Planning",
  active: "Active",
  "on-hold": "On hold",
  completed: "Completed",
};


export function SearchTrigger({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-10 w-full max-w-md items-center gap-2 rounded-lg border bg-background px-3 text-sm text-muted-foreground hover:bg-muted"
    >
      <Search className="size-4" />
      <span className="flex-1 text-left">Search projects, tasks...</span>
    
    </button>
  );
}


export default function SearchResult({
  open,
  onOpenChange,
  projects,
  tasks,
  onSelect,
}) {
  return (
    <Command className='p-0'>
        <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search"
      description="Search projects and tasks"
    >
      <CommandInput placeholder="Search projects, tasks..." />

      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

      
        <CommandGroup heading="Projects">
          {projects.map( (project) =>{
            const dot = projectColors[project.color]?.dot ?? "bg-slate-500";

            return (
              <CommandItem
                key={project.id}
                value={project.name}
                onSelect={()=> {
                  onSelect("project", project);
                }}
              >
                <FolderKanban className="size-4 text-muted-foreground" />
                <span className={`size-2 rounded-full ${dot}`} />
                <span className="flex-1 truncate">{project.name}</span>
                <span className="text-xs text-muted-foreground">
                  {projectStatusNames[project.status]}
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        
        <CommandGroup heading="Tasks">
          {tasks.map( (task) =>{
            const dot = projectColors[task.project?.color]?.dot ?? "bg-slate-500";
            const status = statusStyles[task.status];

            return (
              <CommandItem
                key={task.id}
                value={`${task.title} ${task.project?.name}`}
                onSelect={()=> {
                  onSelect("task", task);
                }}
              >
                <ListChecks className="size-4 text-muted-foreground" />

                <div className="min-w-0 flex-1">
                  <p className="truncate">{task.title}</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className={`size-1.5 rounded-full ${dot}`} />
                    <span className="truncate">{task.project?.name}</span>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${status.pill}`}
                >
                  {status.name}
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>

    </CommandDialog>
    </Command>
  );
}