import CalendarToolbar from "./CalendarToolbar";
import CalendarDayCell from "./CalendarDayCell";
import { useState } from "react";
import CalendarEventDialog from "./CalenderEvent";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage({
  monthLabel,
  days,
  view,
  onToday,
  onPrev,
  onNext,
  onViewChange,
}) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  function handleEventClick(event) {
    setSelectedEvent(event);
  }
  return (
    <div className="space-y-6">
      <CalendarToolbar
        monthLabel={monthLabel}
        view={view}
        onToday={onToday}
        onPrev={onPrev}
        onNext={onNext}
        onViewChange={onViewChange}
      />

      <div className="overflow-x-auto rounded-2xl border p-4">
        <div className="min-w-190">
          
          <div className="mb-3 grid grid-cols-7 gap-2">
            {weekDays.map( (name)=> {
              return (
                <div
                  key={name}
                  className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  {name}
                </div>
              );
            })}
          </div>

          
          <div className="grid grid-cols-7 gap-2">
            {days.map((day)=> {
              return (
                <CalendarDayCell
                  key={day.id}
                  day={day}
                  onClick={handleEventClick}
                />
              );
            })}
          </div>
        </div>
      </div>
      <CalendarEventDialog
        open={!!selectedEvent}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedEvent(null);
          }
        }}
        event={selectedEvent}
      />
    </div>
  );
}
