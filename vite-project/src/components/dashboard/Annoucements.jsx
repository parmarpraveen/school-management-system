import React from "react";

const Annoucements = () => {
  const announcementsData = [
    {
      title: "New Library Books Available",
      date: "2025-08-01",
      description: "New books added to the library",
    },
    {
      title: "New Sports Event",
      date: "2025-08-05",
      description: "New sports event added to the calendar",
    },
    {
      title: "New School Event",
      date: "2025-08-10",
      description: "New school event added to the calendar",
    },
  ];
  return (
    <div className="announcements-section">
      <h3>Announcements</h3>
      <ul id="announcements-list">
        {announcementsData.map((announcement, index) => (
          <li key={index}>{announcement.title} {announcement.date} {announcement.description}</li>
        ))}
      </ul>
    </div>
  );
};

export default Annoucements;
