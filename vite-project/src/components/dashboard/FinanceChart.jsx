import Chart from "chart.js/auto";
import { useEffect, useRef } from "react";
const FinanceChart = () => {
  const financeChartRef = useRef(null);

  useEffect(() => {
    if (!financeChartRef.current) return;
    const financeCtx = financeChartRef.current.getContext("2d");
    var financeXValue = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    var financeYValue = [
      1200, 1500, 1300, 1700, 1600, 1800, 2000, 1900, 2100, 2200, 2300, 2400,
    ];

    const c = new Chart(financeCtx, {
      type: "line",
      data: {
        labels: financeXValue,
        datasets: [
          {
            label: "Monthly Finance",
            data: financeYValue,
            borderColor: "#4f46e5", // Indigo-600
            tension: 0.4, // Smooth curve
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "#374151", // Gray-700
            },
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

    return () => c.destroy();
  }, []);

  return (
    <div className="w-full h-full">
      <canvas id="financeChartcanvas" ref={financeChartRef}></canvas>
    </div>
  );
};

export default FinanceChart;
