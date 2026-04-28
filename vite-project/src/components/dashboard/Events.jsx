import React from "react";

const Events = () => {
  const eventsData = [
    { title: "Math Exam", start: "2025-08-10" },
    { title: "Science Project Due", start: "2025-08-12" },
    { title: "Holiday", start: "2025-08-15" },
  ];
  return (
    <div className="events-section">
      <h3>Upcoming Events</h3>
      <ul id="events-list">
        {eventsData.map((event, index) => (
          <li key={index}>{event.title} {event.start}</li>
        ))}
      </ul>
    </div>
  );
};

export default Events;
