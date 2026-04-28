import Chart from "chart.js/auto";
import { useRef, useEffect } from "react";

const CountChart = () => {
  const studentChartRef = useRef(null);

  useEffect(() => {
    if (!studentChartRef.current) return;

    const xValue = ["Boys", "Girls"];
    const yValue = [500, 400];
    const barColors = ["#072c3dff", "#9b3f87ff"];
    const ctx = studentChartRef.current.getContext("2d");

    const studentChart = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: xValue,
        datasets: [
          {
            label: "Student Distribution",
            data: yValue,
            backgroundColor: barColors,
          },
        ],
      },
    });

    return () => {
      studentChart.destroy();
    };
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <canvas ref={studentChartRef}></canvas>
    </div>
  );
};

export default CountChart;
