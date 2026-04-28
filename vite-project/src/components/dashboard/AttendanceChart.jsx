import { Chart } from "chart.js";
import { useEffect, useRef } from "react";

const AttendanceChart = () => {
  const attendanceRef = useRef(null);

  useEffect(() => {
    if (!attendanceRef.current) return;
    const attendanceCtx = attendanceRef.current.getContext("2d");
    var attendanceXValue = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    var present = [800, 200, 300, 400, 500, 600, 700];
    var absent = [100, 300, 200, 100, 200, 100, 50];

    var attendanceBarColors = ["#4f46e5", "#fb7185"]; // Indigo-600, Rose-400

    const attendanceChart2 = new Chart(attendanceCtx, {
      type: "bar",
      data: {
        labels: attendanceXValue,
        datasets: [
          {
            label: "Present Students",
            data: present,
            backgroundColor: attendanceBarColors[0],
            borderRadius: 4,
          },
          {
            label: "Absent Students",
            data: absent,
            backgroundColor: attendanceBarColors[1],
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: "#374151" },
          },
        },
        scales: {
          y: {
            ticks: { color: "#6b7280" },
            grid: { color: "#f3f4f6" },
          },
          x: {
            ticks: { color: "#6b7280" },
            grid: { display: false },
          },
        },
      },
    });
    return () => {
      attendanceChart2.destroy();
    };
  }, []);
  return (
    <div className="w-full h-full">
      <canvas id="attendanceChart" ref={attendanceRef}></canvas>
    </div>
  );
};

export default AttendanceChart;
