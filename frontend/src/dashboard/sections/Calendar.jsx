import React, { useState } from "react";
import { Calendar as BigCalendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const CalendarPage = () => {

  const [events, setEvents] = useState([
    {
      title: "Team Meeting",
      start: new Date(2026, 2, 9, 10, 0),
      end: new Date(2026, 2, 9, 11, 0),
    },
    {
      title: "Project Deadline",
      start: new Date(2026, 2, 12, 14, 0),
      end: new Date(2026, 2, 12, 15, 0),
    },
  ]);

  const [view, setView] = useState("month");

  const handleSelectSlot = ({ start, end }) => {
    const title = window.prompt("Enter Event Title");

    if (title) {
      setEvents([...events, { start, end, title }]);
    }
  };

  return (
    <div style={{ height: "100vh", padding: "20px", background: "white" }}>
      <h2 style={{ marginBottom: "20px" }}>Project Calendar</h2>

      <BigCalendar
        localizer={localizer}
        events={events}
        selectable
        startAccessor="start"
        endAccessor="end"
        view={view}
        onView={(newView) => setView(newView)}
        views={["month", "week", "day", "agenda"]}
        style={{ height: "600px" }}
        onSelectSlot={handleSelectSlot}
      />
    </div>
  );
};

export default CalendarPage;