const datacard = document.getElementById("datacard");
datacard.innerHTML = Card() + Card() + Card();

// Adding the student count chart
const charts = document.getElementById("studentChartdiv");
charts.innerHTML = countChart() + attendanceChart();
const ctx = document.getElementById('studentChart').getContext('2d');
var xValue = ["Boys", "Girls"];
var yValue = [500, 400];
var barColors = ["#072c3dff", "#9b3f87ff"];
const studentChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: xValue,
        datasets: [{
            label: 'Student Distribution',
            data: yValue,
            backgroundColor: barColors
        }]
    }
});

// Adding the attendance chart
const attendanceCtx = document.getElementById('attendanceChart').getContext('2d');
var attendanceXValue = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
var present = [800, 200, 300, 400, 500, 600, 700];
var absent = [100, 300, 200, 100, 200, 100, 50];
var attendanceYValue = [present, absent];
var attendanceBarColors = ["#ffffffff", "#ff07076e"];
const attendanceChart2 = new Chart(attendanceCtx, {
    type: 'bar',
    data: {
        labels: attendanceXValue,
        datasets: [{
            label: 'Present Students',
            data: present,
            backgroundColor: attendanceBarColors[0]
        },
        {
            label: 'Absent Students',
            data: absent,
            backgroundColor: attendanceBarColors[1]
        }]

    },
    options: {
    legend: {display: false}
  }
});

// Adding the finance chart
const financeCharts = document.getElementById("financeChartdiv");
financeCharts.innerHTML = financeChart();
const financeCtx = document.getElementById('financeChartcanvas').getContext('2d');
var financeXValue = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var financeYValue = [1200, 1500, 1300, 1700, 1600, 1800, 2000, 1900, 2100, 2200, 2300, 2400];
new Chart(financeCtx, {
    type: 'line',
    data: {
        labels: financeXValue,
        datasets: [{
            label: 'Monthly Finance',
            data: financeYValue,
            borderColor: '#ffffffff',
            fill: false
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// Adding the calendar
document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar-placeholder');

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth', // Options: 'dayGridWeek', 'timeGridDay', etc.
    height: '300px',
    events: [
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
  });

  calendar.render();
});

// Adding the events list
const eventsData = [
  { title: 'Math Exam', start: '2025-08-10' },
  { title: 'Science Project Due', start: '2025-08-12' },
  { title: 'Holiday', start: '2025-08-15' }
];
const eventsListEl = document.getElementById('events-list');
  eventsData.forEach(event => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="event-title">${event.title}</div>
      <div class="event-date">${event.start}</div>
    `;
    eventsListEl.appendChild(li);
  });

//   Adding announcements
const announcementsData = [
  { title: 'New Library Books Available', date: '2025-08-01' ,description:"New books added to the library"},
  { title: 'New Sports Event', date: '2025-08-05' ,description:"New sports event added to the calendar"},
  { title: 'New School Event', date: '2025-08-10' ,description:"New school event added to the calendar"}];

const announcementsListEl = document.getElementById('announcements-list');
announcementsData.forEach(announcement => {
  const li = document.createElement('li');
  li.innerHTML = `<div class="announcement-item" style="display: flex; flex-direction: row; justify-content: space-between;">
    <div class="announcement-title">${announcement.title}</div>
    <div class="announcement-date">${announcement.date}</div>
    </div>
    <div class="announcement-description">${announcement.description}</div>
  `;
  announcementsListEl.appendChild(li);
});