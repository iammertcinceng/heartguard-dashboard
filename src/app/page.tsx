"use client";

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Activity, AlertTriangle, Settings, HeartPulse } from 'lucide-react';

// Veri tipi tanımlaması
interface DataPoint {
  time: string;
  bpm: number;
  isAnomaly: boolean;
}

export default function HeartGuardDashboard() {
  const [data, setData] = useState<DataPoint[]>([]);
  const [threshold, setThreshold] = useState<number>(100);
  const [currentBpm, setCurrentBpm] = useState<number>(75);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [isAutoMode, setIsAutoMode] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Gerçek zamanlı veri simülasyonu
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
      
      // Normalde 65-85 arası, %10 ihtimalle 110-140 arası spike (anomali)
      const isSpike = Math.random() > 0.9;
      const newBpm = isSpike 
        ? Math.floor(Math.random() * 30) + 110 
        : Math.floor(Math.random() * 20) + 65;

      setCurrentBpm(newBpm);

      setData(prevData => {
        const newData = [...prevData, { 
          time: timeString, 
          bpm: newBpm, 
          isAnomaly: newBpm > threshold 
        }];
        // Sadece son 30 veriyi ekranda tut (performans ve görünüm için)
        if (newData.length > 30) return newData.slice(newData.length - 30);
        return newData;
      });

    }, 1000); // Her saniyede 1 veri

    return () => clearInterval(interval);
  }, [threshold]);

  // Eşik aşıldığında loga uyarı düşme
  useEffect(() => {
    if (currentBpm > threshold) {
      const timeNow = new Date().toLocaleTimeString();
      setAlerts(prev => [`${timeNow} - Kırmızı Kod: ${currentBpm} BPM!`, ...prev].slice(0, 5));
    }
  }, [currentBpm, threshold]);

  const handleAutoModeToggle = () => {
    setIsAutoMode(!isAutoMode);
    if (!isAutoMode) setThreshold(100); // Oto moda geçince standardı 100 yap
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <header className="mb-8 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 text-emerald-400">
            <HeartPulse className="w-8 h-8" />
            HeartGuard KDS
          </h1>
          <p className="text-slate-400 mt-1">Gerçek Zamanlı Anomali Tespit Monitörü</p>
        </div>
        <div className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 ${currentBpm > threshold ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
          <Activity className="w-5 h-5" />
          Anlık: {currentBpm} BPM
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sol Panel - Kontroller */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-slate-400" /> Parametreler
            </h2>
            
            <div className="mb-6">
              <label className="flex items-center justify-between mb-2">
                <span className="text-slate-300">Mod</span>
                <button 
                  onClick={handleAutoModeToggle}
                  className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${isAutoMode ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-slate-800 text-slate-300'}`}
                >
                  {isAutoMode ? 'Oto İzleme' : 'Dinamik Eşik'}
                </button>
              </label>
            </div>

            <div className={`transition-opacity ${isAutoMode ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              <label className="block text-slate-300 mb-2">
                Anomali Eşik Değeri: <span className="font-bold text-white">{threshold} BPM</span>
              </label>
              <input 
                type="range" 
                min="80" 
                max="150" 
                value={threshold} 
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
              <p className="text-xs text-slate-500 mt-2">Bu değerin üzerindeki atımlar grafikte ve sistemde tehlike olarak işaretlenir.</p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-400">
              <AlertTriangle className="w-5 h-5" /> Son Uyarılar
            </h2>
            <div className="space-y-3">
              {alerts.length === 0 ? (
                <p className="text-slate-500 text-sm">Henüz anomali tespit edilmedi.</p>
              ) : (
                alerts.map((alert, idx) => (
                  <div key={idx} className="text-sm p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-300">
                    {alert}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sağ Panel - Grafik */}
        <div className="lg:col-span-3 bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h2 className="text-xl font-semibold mb-6">Canlı Veri Akışı</h2>
          <div className="h-[400px] w-full">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#475569" fontSize={12} tickMargin={10} />
                  <YAxis domain={[40, 160]} stroke="#475569" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                    itemStyle={{ color: '#34d399' }}
                  />
                  <ReferenceLine y={threshold} label={{ position: 'top', value: `Eşik: ${threshold}`, fill: '#ef4444', fontSize: 12 }} stroke="#ef4444" strokeDasharray="5 5" />
                  <Line 
                    type="monotone" 
                    dataKey="bpm" 
                    stroke="#34d399" 
                    strokeWidth={3} 
                    dot={(props) => {
                      const { cx, cy, payload } = props;
                      if (payload.bpm > threshold) {
                        return <circle cx={cx} cy={cy} r={6} fill="#ef4444" stroke="none" />;
                      }
                      return <circle cx={cx} cy={cy} r={3} fill="#34d399" stroke="none" />;
                    }}
                    isAnimationActive={false} 
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
