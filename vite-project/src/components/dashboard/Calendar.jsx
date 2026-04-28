import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'


function Calendar() {

    const events = [
      {
        title: 'Math Exam',
        start: '2025-08-10'
      },
      {
        title: 'Science Project Due',
        start: '2025-08-12'
      },
      {
        title: 'Holiday',
        start: '2025-08-15'
      }
    ]

  return (
    <div >
        <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" height="300px" events={events} />
    </div>
  )
}

export default Calendar