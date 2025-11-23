import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { SensorData, SensorAverage, HistoricalData } from '../types/sensor';

// Connect to backend server
const socket = io('http://localhost:5000');

export const useSensorData = () => {
  const [currentData, setCurrentData] = useState<SensorData | null>(null);
  const [averageData, setAverageData] = useState<SensorAverage | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  useEffect(() => {
    // Connection status handlers
    socket.on('connect', () => {
      setConnectionStatus('connected');
    });

    socket.on('disconnect', () => {
      setConnectionStatus('disconnected');
    });

    // Raw sensor data
    socket.on('sensor-data', (sensor: SensorData) => {
      setCurrentData(sensor);
      setLastUpdate(new Date());
    });

    // Average every 4 min
    socket.on('sensor-average', (avg: SensorAverage) => {
      setAverageData(avg);
      
      // Add to historical data for line chart
      const historicalPoint: HistoricalData = {
        timestamp: avg.timestamp,
        voltage: avg.voltage,
        ampere: avg.ampere,
        watt: avg.watt,
        energy: avg.energy,
      };

      setHistoricalData(prev => {
        const updated = [...prev, historicalPoint];
        // Keep last 20 data points
        return updated.slice(-20);
      });
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('sensor-data');
      socket.off('sensor-average');
    };
  }, []);

  return {
    currentData,
    averageData,
    historicalData,
    lastUpdate,
    connectionStatus,
  };
};