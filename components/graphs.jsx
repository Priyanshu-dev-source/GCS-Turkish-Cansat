"use client";
import React, { useEffect, useRef, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const initialLabels = Array.from({ length: 20 }, (_, i) => i.toString());
const initialData1 = Array.from({ length: 20 }, () => Math.random() * 70 + 10);
const initialData2 = Array.from({ length: 20 }, () => Math.random() * 70 + 10);

const Graphs = ({ xAxisName, yAxisName, graphName }) => {
  const [labels, setLabels] = useState(initialLabels);
  const [data1, setData1] = useState(initialData1);
  const [data2, setData2] = useState(initialData2);
  const intervalRef = useRef();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setLabels((prev) => [
        ...prev.slice(1),
        (parseInt(prev[prev.length - 1]) + 1).toString(),
      ]);
      setData1((prev) => [...prev.slice(1), Math.random() * 70 + 10]);
      setData2((prev) => [...prev.slice(1), Math.random() * 70 + 10]);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  const data = {
    labels,
    datasets: [
      {
        data: data1,
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        tension: 0.4,
        borderWidth: 1,
        pointRadius: false
      },
      {
        data: data2,
        borderColor: "#f59e42",
        backgroundColor: "#f59e42",
        tension: 0.4,
        borderWidth: 1,
        pointRadius: false
      },
    ],
  };

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         display: false, // ← Removed legend (Blue/Orange Line)
//       },
//       title: {
//         display: true,
//         text: graphName,
//         color: "#fff",
//         font: { size: 12 },
//       },
//     },
//     scales: {
//       x: {
//         title: {
//           display: true,
//           text: xAxisName,
//         },
//         ticks: { color: "#fff" },
//         grid: { color: "rgba(255,255,255,0.3)" },
//       },
//       y: {
//         title: {
//           display: true,
//           text: yAxisName,
//         },
//         min: 10,
//         max: 80,
//         ticks: {
//           stepSize: 10,
//           color: "#fff",
//         },
//         grid: { color: "rgba(255,255,255,0.3)" },
//       },
//     },
//   };

const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 0,
    },
    transitions: {
      active: {
        animation: {
          duration: 300,
          easing: "linear"
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: graphName,
        color: "#fff",
        font: { size: 12 },
      },
    },
    elements: {
      line: {
        tension: 0.4,
        borderWidth: 1,
      },
      point: {
        radius: 2,
        hoverRadius: 3,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: xAxisName,
        },
        ticks: { color: "#fff" },
        grid: { color: "rgba(255,255,255,0.3)" },
      },
      y: {
        title: {
          display: true,
          text: yAxisName,
        },
        
        ticks: {
          stepSize: 10,
          color: "#fff",
        },
        grid: { color: "rgba(255,255,255,0.3)" },
      },
    },
  };
  

  return (
    <div className="w-full max-w-[350px] h-[200px] bg-black rounded-lg shadow-lg relative">
      <Line data={data} options={options} className="absolute inset-0" />
    </div>
  );
};

export default Graphs;

