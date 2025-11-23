import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import LoadingScreen from "./LoadingScreen"; // ✅ ECG loading screen

const socket = io("http://localhost:5000"); // Replace with your backend URL

const CostPrediction = () => {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ track loading state

  useEffect(() => {
    // Listen for incoming prediction data
    socket.on("monthly-prediction", (data) => {
      setPrediction(data);
      setLoading(false); // ✅ stop loading when data arrives
    });

    return () => {
      socket.off("monthly-prediction");
    };
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {prediction ? (
          <>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Monthly Cost Prediction
              </h1>
              <p className="text-gray-400">
                Real-time update based on current energy usage
              </p>
            </div>

            {/* Cost Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#1B1B1B] rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                <span className="text-4xl mb-4">⚡</span>
                <p className="text-gray-400 mb-2">Energy Used So Far</p>
                <p className="text-2xl font-bold text-white">
                  {prediction.energySoFar?.toFixed(2)} kWh
                </p>
              </div>

              <div className="bg-[#1B1B1B] rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                <span className="text-4xl mb-4">📈</span>
                <p className="text-gray-400 mb-2">Predicted Energy</p>
                <p className="text-2xl font-bold text-white">
                  {prediction.predictedEnergy?.toFixed(2)} kWh
                </p>
              </div>

              <div className="bg-[#1B1B1B] rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                <span className="text-4xl mb-4">💰</span>
                <p className="text-gray-400 mb-2">Predicted Bill</p>
                <p className="text-2xl font-bold text-white">
                  {prediction.predictedBill?.toFixed(2)} LKR
                </p>
              </div>
            </div>

            {/* Optional details */}
            <div className="bg-[#1B1B1B] rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-white mb-4">Details</h2>
              <p className="text-gray-400">
                Month-to-date energy usage and predicted cost for this billing
                cycle.
              </p>
            </div>
          </>
        ) : (
          // If no prediction after loading, show fallback
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block animate-pulse">📡</span>
            <p className="text-gray-400 text-xl italic">
              Waiting for monthly cost data...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CostPrediction;
