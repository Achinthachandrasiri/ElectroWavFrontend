import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import LoadingScreen from "./LoadingScreen";

const CircularGauge = ({ label, value, unit, max, icon, color = "#35AF87" }) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const percentage = Math.min((animatedValue / max) * 100, 100);
  const circumference = 2 * Math.PI * 85;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-[#1B1B1B] rounded-2xl border border-[#1B1B1B]/20 hover:border-[#35AF87]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#35AF87]/20 group">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Background Circle */}
        <svg className="absolute transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r="85"
            stroke="#232423"
            strokeWidth="12"
            fill="none"
          />
          {/* Animated Progress Circle */}
          <circle
            cx="96"
            cy="96"
            r="85"
            stroke={color}
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 8px ${color}40)`
            }}
          />
        </svg>

        {/* Center Content */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
            {icon}
          </span>
          <div className="text-3xl font-bold text-white mb-1 group-hover:text-[#35AF87] transition-colors duration-300">
            {animatedValue.toFixed(2)}
          </div>
          <div className="text-sm font-medium text-gray-400">{unit}</div>
        </div>

        {/* Percentage Badge */}
        <div className="absolute -bottom-2 bg-[#0B0B0B] px-3 py-1 rounded-full border border-[#35AF87]/30">
          <span className="text-xs font-bold text-[#35AF87]">
            {percentage.toFixed(0)}%
          </span>
        </div>
      </div>

      <h3 className="mt-6 text-lg font-semibold text-white tracking-wide">
        {label}
      </h3>
    </div>
  );
};

const StatCard = ({ label, value, icon }) => (
  <div className="bg-[#1B1B1B] p-4 rounded-xl border border-[#1B1B1B] hover:border-[#35AF87]/50 transition-all duration-300">
    <div className="flex items-center gap-3">
      <span className="text-2xl">{icon}</span>
      <div>
        <p className="text-sm text-gray-400 font-medium">{label}</p>
        <p className="text-lg font-bold text-[#35AF87]">{value}</p>
      </div>
    </div>
  </div>
);

const SensorCard = () => {
  const [data, setData] = useState(null);
  const [average4min, setAverage4min] = useState(null);
  const [average1hr, setAverage1hr] = useState(null);
  const [average1day, setAverage1day] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("connect", () => {
      console.log("Connected to WebSocket server");
      setError(null);
    });

    socket.on("connect_error", () => {
      setError("Failed to connect to the server");
      setLoading(false);
    });

    socket.on("sensor-data", (sensor) => {
      console.log("Received sensor data:", sensor);
      setData(sensor);
      setLoading(false);
    });

    socket.on("sensor-average-4min", (avg) => {
      console.log("Received 4min average:", avg);
      setAverage4min(avg);
    });

    socket.on("sensor-average-1hr", (avg) => {
      console.log("Received 1hr average:", avg);
      setAverage1hr(avg);
    });

    socket.on("sensor-average-1day", (avg) => {
      console.log("Received 1day average:", avg);
      setAverage1day(avg);
    });

    const timer = setTimeout(() => setLoading(false), 5000);

    return () => {
      socket.disconnect();
      clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="w-full min-h-screen bg-[#1B1B1B] flex items-center justify-center p-4">
        <div className="bg-[#0B0B0B] rounded-xl p-8 border border-red-500/20 shadow-xl text-center">
          <span className="text-6xl mb-4 block">⚠️</span>
          <p className="text-xl font-bold text-red-400 animate-pulse">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {data ? (
          <>
            {/* Main Gauges */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <CircularGauge
                label="Voltage"
                value={Number(data.voltage || 0)}
                unit="V"
                max={250}
                icon="🔌"
                color="#35AF87"
              />
              <CircularGauge
                label="Current"
                value={Number(data.current || 0)}
                unit="A"
                max={20}
                icon="🔋"
                color="#16796E"
              />
              <CircularGauge
                label="Real Power"
                value={Number(data.realPower || 0)}
                unit="W"
                max={3000}
                icon="💡"
                color="#35AF87"
              />
              <CircularGauge
                label="Cumulative Energy"
                value={Number(data.cumulativeEnergy || 0)}
                unit="Wh"
                max={10000}
                icon="⚙️"
                color="#16796E"
              />
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <StatCard
                label="Apparent Power"
                value={`${Number(data.apparentPower || 0).toFixed(2)} VA`}
                icon="⚡"
              />
              <StatCard
                label="Power Factor"
                value={Number(data.powerFactor || 0).toFixed(3)}
                icon="📊"
              />
              <StatCard
                label="Frequency"
                value={`${Number(data.frequency || 0).toFixed(2)} Hz`}
                icon="🌐"
              />
              <StatCard
                label="Interval Energy"
                value={`${Number(data.energy || 0).toFixed(4)} Wh`}
                icon="📈"
              />
            </div>

            {/* Averages Section */}
            <div className="space-y-6">
              {/* 4-Minute Average */}
              {average4min && (
                <div className="[bg-[#1B1B1B]] rounded-2xl p-0 md:p-0">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">📊</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      4-Minute Average
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                      label="Avg Voltage"
                      value={`${Number(average4min.voltage || 0).toFixed(2)} V`}
                      icon="🔌"
                    />
                    <StatCard
                      label="Avg Current"
                      value={`${Number(average4min.ampere || 0).toFixed(2)} A`}
                      icon="🔋"
                    />
                    <StatCard
                      label="Avg Power"
                      value={`${Number(average4min.watt || 0).toFixed(2)} W`}
                      icon="💡"
                    />
                    <StatCard
                      label="Avg Energy"
                      value={`${Number(average4min.energy || 0).toFixed(4)} Wh`}
                      icon="⚙️"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm text-gray-400 border-t border-[#232423] pt-4">
                    <span>Samples: {average4min.count || 0}</span>
                    <span>Updated: {new Date(average4min.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              )}

              {/* 1-Hour Average */}
              {average1hr && (
                <div className="[bg-[#1B1B1B]] rounded-2xl p-0 md:p-0">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">⏱️</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      1-Hour Average
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                      label="Avg Voltage"
                      value={`${Number(average1hr.voltage || 0).toFixed(2)} V`}
                      icon="🔌"
                    />
                    <StatCard
                      label="Avg Current"
                      value={`${Number(average1hr.ampere || 0).toFixed(2)} A`}
                      icon="🔋"
                    />
                    <StatCard
                      label="Avg Power"
                      value={`${Number(average1hr.watt || 0).toFixed(2)} W`}
                      icon="💡"
                    />
                    <StatCard
                      label="Avg Energy"
                      value={`${Number(average1hr.energy || 0).toFixed(4)} Wh`}
                      icon="⚙️"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm text-gray-400 border-t border-[#232423] pt-4">
                    <span>Samples: {average1hr.count || 0}</span>
                    <span>Updated: {new Date(average1hr.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              )}

              {/* 1-Day Average */}
              {average1day && (
                <div className="[bg-[#1B1B1B]] rounded-2xl p-0 md:p-0">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">📅</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      1-Day Average
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                      label="Avg Voltage"
                      value={`${Number(average1day.voltage || 0).toFixed(2)} V`}
                      icon="🔌"
                    />
                    <StatCard
                      label="Avg Current"
                      value={`${Number(average1day.ampere || 0).toFixed(2)} A`}
                      icon="🔋"
                    />
                    <StatCard
                      label="Avg Power"
                      value={`${Number(average1day.watt || 0).toFixed(2)} W`}
                      icon="💡"
                    />
                    <StatCard
                      label="Avg Energy"
                      value={`${Number(average1day.energy || 0).toFixed(4)} Wh`}
                      icon="⚙️"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm text-gray-400 border-t border-[#232423] pt-4">
                    <span>Samples: {average1day.count || 0}</span>
                    <span>Updated: {new Date(average1day.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block animate-pulse">📡</span>
            <p className="text-gray-400 text-xl italic">
              Waiting for live sensor data...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SensorCard;