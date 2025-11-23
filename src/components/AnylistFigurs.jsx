import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const API_BASE_URL = "http://localhost:5000"; // your backend

const AnylistFigures = () => {
  const [chartData, setChartData] = useState(null);
  const [highestUsage, setHighestUsage] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch data
  useEffect(() => {
    const fetchPeakPower = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/peekTimeOfUsage`);
        const data = response.data.data;

        if (data) {
          setChartData({
            labels: ["Morning", "Afternoon", "Evening", "Night"],
            datasets: [
              {
                label: "Energy Consumption (kWh)",
                data: [
                  data.morning.energy,
                  data.afternoon.energy,
                  data.evening.energy,
                  data.night.energy,
                ],
                backgroundColor: [
                  "#60A5FA", // blue
                  "#FBBF24", // yellow
                  "#F472B6", // pink
                  "#34D399", // green
                ],
                borderRadius: 8,
              },
            ],
          });

          setHighestUsage({
            period: data.highestUsagePeriod,
            energy: data.highestEnergy,
          });
        }
      } catch (error) {
        console.error("❌ Error fetching peak power data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPeakPower();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Loading energy data...
      </div>
    );
  }

  if (!chartData) {
    return (
      <div className="flex items-center justify-center h-screen text-red-400 text-lg">
        Failed to load chart data 😞
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] p-4 md:p-8 text-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          ⚡ Energy Usage by Period
        </h1>

        <div className="bg-[#111827] rounded-2xl shadow-lg p-6">
          <Bar
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                legend: { position: "top", labels: { color: "#fff" } },
                title: {
                  display: true,
                  text: "Energy Consumption (kWh) by Time of Day",
                  color: "#fff",
                  font: { size: 18 },
                },
              },
              scales: {
                x: {
                  ticks: { color: "#e5e7eb" },
                  grid: { color: "rgba(255,255,255,0.1)" },
                },
                y: {
                  ticks: { color: "#e5e7eb" },
                  grid: { color: "rgba(255,255,255,0.1)" },
                },
              },
            }}
          />
        </div>

        {highestUsage && (
          <div className="mt-8 text-center">
            <p className="text-lg text-gray-300">Highest Usage Period:</p>
            <p className="text-2xl font-semibold text-amber-400">
              {highestUsage.period.toUpperCase()} — {highestUsage.energy.toFixed(2)} kWh
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnylistFigures;
