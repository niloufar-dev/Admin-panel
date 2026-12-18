"use client";

import { Suspense, useEffect, useState } from "react";

import { getCalendarEvents } from "@/features/calendar/services/calendarService";
import CalendarPage from "@/features/calendar/component/CalenderPage";
import Loading from "@/app/Loading";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];


function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function shiftEventDates(events) {
  if (events.length === 0) return [];

  const baseDate = new Date("2026-12-14T00:00:00");
  const today = new Date();

  const diff = Math.round(
    (new Date(today.getFullYear(), today.getMonth(), today.getDate()) -
      new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate())) /
      (1000 * 60 * 60 * 24)
  );

  return events.map( (event)=> {
    const date = new Date(event.date + "T00:00:00");
    date.setDate(date.getDate() + diff);

    return {
      ...event,
      date: toDateString(date),
    };
  });
}

function buildDays(currentMonth, events) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((firstDayIndex + daysInMonth) / 7) * 7;

  const todayString = toDateString(new Date());
  const days = [];

  for (let i = 0; i < totalCells; i++) {
    const date = new Date(year, month, 1 - firstDayIndex + i);
    const id = toDateString(date);

    const dayEvents = events.filter((event)=> {
      return event.date === id;
    });

    days.push({
      id: id,
      number: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
      isToday: id === todayString,
      events: dayEvents,
    });
  }

  return days;
}

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(function () {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [view, setView] = useState("month");

  useEffect( ()=> {
    async function load() {
      const data = await getCalendarEvents();
      console.log(data);
      
      setEvents(shiftEventDates(data));
    }

    load();
  }, []);

  function handleToday() {
    const now = new Date();
    setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  }

  function handlePrev() {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  }

  function handleNext() {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  }

  const monthLabel =
    monthNames[currentMonth.getMonth()] + " " + currentMonth.getFullYear();

  return (
  <Suspense fallback={<Loading />}>
      <CalendarPage
      monthLabel={monthLabel}
      days={buildDays(currentMonth, events)}
      view={view}
      onToday={handleToday}
      onPrev={handlePrev}
      onNext={handleNext}
      onViewChange={setView}
    />
  </Suspense>
  );
}