export const eventStyles = {
  meeting: { dot: "bg-green-800", chip: "bg-green-200 text-green-800" },

  task: { dot: "bg-blue-800", chip: "bg-blue-200 text-blue-800" },

  deadline: { dot: "bg-rose-800", chip: "bg-rose-200 text-rose-700" },
};

export default function CalendarDayCell({ day, onClick }) {
  let cellClass = "min-h-28 rounded-xl border p-2 bg-background";

  if (!day.isCurrentMonth) {
    cellClass = "min-h-28 rounded-xl border p-2 bg-muted/50";
  }

  if (day.isToday) {
    cellClass =
      "min-h-28 rounded-xl border border-violet-500 p-2 bg-background";
  }

  let numberClass = "text-sm font-medium";

  if (day.isToday) {
    numberClass =
      "flex size-6 items-center justify-center rounded-full bg-[#594de6] text-xs font-semibold text-white";
  }

  if (!day.isCurrentMonth) {
    numberClass = "text-sm font-medium text-muted-foreground";
  }

  return (
    <div className={cellClass}>
      <span className={numberClass}>{day.number}</span>

      <div className="mt-2 space-y-1">
        {day.events.map((event) => {
          const style = eventStyles[event.type] ?? eventStyles.task;

          return (
            <div
              onClick={() => onClick(event)}
              key={event.id}
              className={`truncate rounded px-1.5 cursor-pointer py-1 text-[11px] font-medium ${style.chip}`}
            >
              {event.title}
            </div>
          );
        })}
      </div>
    </div>
  );
}
