import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid
} from "recharts";
import { 
  Activity, 
  Thermometer, 
  Droplets, 
  Wind, 
  Package, 
  Waves,
  Power,
  History,
  Loader2,
  Box,
  Sparkles,
  Zap,
  Check,
  RotateCcw,
  MousePointer
} from "lucide-react";
import { SensorData, HistoricalReading, DeviceActionLog } from "../types";
import { calculateAmoniaPpm, getAmoniaStatus } from "../services/iotService";
import { KNOWN_ESP_IPS } from "../services/iotService";

interface MonitoringPageProps {
  sensor: SensorData;
  history: HistoricalReading[];
  isConnected: boolean;
  espIp: string;
  onUpdateIp: (ip: string) => void;
  onSendCommand: (endpoint: string, device: "fan" | "pump" | "feed" | "mode", action: string) => Promise<boolean>;
  commandLogs: DeviceActionLog[];
}

export const MonitoringPage: React.FC<MonitoringPageProps> = ({
  sensor,
  history,
  isConnected,
  espIp,
  onUpdateIp,
  onSendCommand,
  commandLogs,
}) => {
  const [loadingDevice, setLoadingDevice] = useState<string | null>(null);
  const [controlView, setControlView] = useState<"2d" | "3d">("2d");
  const [hovered3dPart, setHovered3dPart] = useState<string | null>(null);

  const isAuto = sensor.mode === "auto";

  const handleToggleMode = async () => {
    const nextMode = isAuto ? "manual" : "auto";
    setLoadingDevice("mode");
    await onSendCommand(`/mode?set=${nextMode}`, "mode", `Ubah ke Mode ${nextMode.toUpperCase()}`);
    setLoadingDevice(null);
  };

  const handleToggleFan = async () => {
    const nextState = !sensor.fan_status;
    setLoadingDevice("fan");
    await onSendCommand(`/fan?state=${nextState ? "on" : "off"}`, "fan", `Saklar Kipas Exhaust (${nextState ? "ON" : "OFF"})`);
    setLoadingDevice(null);
  };

  const handleTogglePump = async () => {
    const nextState = !sensor.pump_status;
    setLoadingDevice("pump");
    await onSendCommand(`/pump?state=${nextState ? "on" : "off"}`, "pump", `Saklar Pompa Air (${nextState ? "ON" : "OFF"})`);
    setLoadingDevice(null);
  };

  const handleDispenseFeed = async () => {
    setLoadingDevice("feed");
    await onSendCommand("/feed", "feed", "Buka dispenser pakan servo 1.5 detik");
    setLoadingDevice(null);
  };

  const fallbackHistory: HistoricalReading[] = [{
    timestamp: new Date().toISOString(),
    timeFormatted: "00:00",
    temperature: 25.0,
    humidity: 50.0,
    gas: 380,
    feed_capacity: 50,
    water_level: 50
  }];

  const chartData = history.length > 0 ? history : fallbackHistory;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-[#252B27]">
      {/* 1. TOP OPERATIONAL STATUS & IP QUICK SWITCHER */}
      <div className="farm-card p-6 bg-white space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? "bg-[#55836A] animate-pulse" : "bg-[#D99A35]"}`} />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#68776A]">
                Pusat Kontrol & Telemetri Kandang
              </span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#252B27] mt-1">
              Live Monitoring Kandang Komersial #01
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#F5F5F2] border border-[#E5E7E2] text-xs font-mono">
              <span className="text-[#777F79] px-2 text-[11px]">IP ESP32:</span>
              {KNOWN_ESP_IPS.map((ip) => (
                <button
                  key={ip}
                  onClick={() => onUpdateIp(ip)}
                  className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                    espIp === ip
                      ? "bg-[#34443B] text-white font-bold"
                      : "text-[#252B27] hover:bg-white"
                  }`}
                >
                  {ip}
                </button>
              ))}
            </div>

            <button
              onClick={handleToggleMode}
              disabled={loadingDevice === "mode"}
              className={`px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 transition-colors border shadow-2xs cursor-pointer ${
                isAuto
                  ? "bg-[#34443B] text-white border-[#34443B] hover:bg-[#252B27]"
                  : "bg-[#D88B45] text-white border-[#D88B45] hover:bg-[#C27835]"
              }`}
            >
              {loadingDevice === "mode" ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <Power className="w-4 h-4" />
              )}
              <span>MODE {sensor.mode.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. LIVE 5-METRIC TELEMETRY CARDS (INTERACTIVE & VISUAL GAUGE) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Suhu */}
        <div className="farm-card p-5 bg-white space-y-3 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-[#E5E7E2] group cursor-pointer">
          <div className="flex items-center justify-between text-[#777F79]">
            <span className="text-xs font-bold uppercase tracking-wider group-hover:text-[#34443B] transition-colors">
              Suhu Kandang
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#D88B45]/10 flex items-center justify-center text-[#D88B45] group-hover:scale-110 transition-transform">
              <Thermometer className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-serif font-bold text-[#252B27] group-hover:text-[#34443B] transition-colors">
              {isConnected ? sensor.temperature : "--"}
            </span>
            <span className="text-xs text-[#777F79] font-medium">°C</span>
          </div>
          {/* Animated Thermometer Gauge Bar */}
          <div className="space-y-1 pt-1">
            <div className="w-full bg-[#E5E7E2]/70 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  sensor.temperature > 32 ? "bg-[#C65348] animate-pulse" : "bg-[#55836A]"
                }`}
                style={{ width: `${Math.min(100, Math.max(10, ((sensor.temperature - 15) / 25) * 100))}%` }}
              />
            </div>
            <div className="text-[10px] text-[#777F79] flex items-center justify-between font-mono">
              <span>15°C</span>
              <span className={sensor.temperature > 32 ? "text-[#C65348] font-bold" : "text-[#55836A] font-bold"}>
                {sensor.temperature > 32 ? "STRES PANAS" : "TERMAL IDEAL"}
              </span>
              <span>40°C</span>
            </div>
          </div>
        </div>

        {/* Card 2: Kelembapan */}
        <div className="farm-card p-5 bg-white space-y-3 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-[#E5E7E2] group cursor-pointer">
          <div className="flex items-center justify-between text-[#777F79]">
            <span className="text-xs font-bold uppercase tracking-wider group-hover:text-[#34443B] transition-colors">
              Kelembapan
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#55836A]/10 flex items-center justify-center text-[#55836A] group-hover:scale-110 transition-transform">
              <Droplets className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-serif font-bold text-[#252B27] group-hover:text-[#34443B] transition-colors">
              {isConnected ? sensor.humidity : "--"}
            </span>
            <span className="text-xs text-[#777F79] font-medium">%</span>
          </div>
          {/* Animated Humidity Gauge Bar */}
          <div className="space-y-1 pt-1">
            <div className="w-full bg-[#E5E7E2]/70 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#38BDF8] to-[#55836A] rounded-full transition-all duration-700 ease-out"
                style={{ width: `${Math.min(100, Math.max(5, sensor.humidity))}%` }}
              />
            </div>
            <div className="text-[10px] text-[#777F79] flex items-center justify-between font-mono">
              <span>0%</span>
              <span className="text-[#55836A] font-bold">50 - 65% NYAMAN</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Card 3: Gas Amonia */}
        {(() => {
          const ppm = calculateAmoniaPpm(sensor.gas);
          const status = getAmoniaStatus(ppm);
          const isDanger = ppm >= 25;
          return (
            <div className="farm-card p-5 bg-white space-y-3 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-[#E5E7E2] group cursor-pointer">
              <div className="flex items-center justify-between text-[#777F79]">
                <span className="text-xs font-bold uppercase tracking-wider group-hover:text-[#34443B] transition-colors">
                  Gas Amonia
                </span>
                <div 
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110`}
                  style={{ backgroundColor: `${status.color}18`, color: status.color }}
                >
                  <Wind className={`w-4 h-4 ${isDanger ? "animate-bounce" : ""}`} />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-serif font-bold text-[#252B27] group-hover:text-[#34443B] transition-colors">
                  {isConnected ? ppm : "--"}
                </span>
                <span className="text-xs text-[#777F79] font-medium">PPM</span>
                <span className="text-[11px] font-mono text-[#9BA39D]">({sensor.gas} RAW)</span>
              </div>
              {/* Animated Gas Safety Meter Bar */}
              <div className="space-y-1.5 pt-1">
                <div className="w-full bg-[#E5E7E2]/70 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{ 
                      backgroundColor: status.color, 
                      width: `${Math.min(100, Math.max(8, (ppm / 50) * 100))}%` 
                    }}
                  />
                </div>
                <div className="text-[10px] text-[#777F79] flex items-center justify-between font-mono">
                  <span>&lt;20 Ideal</span>
                  <span className="font-bold text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: `${status.color}20`, color: status.color }}>
                    {status.label}
                  </span>
                  <span>&gt;40 Bahaya</span>
                </div>
                <p className="text-[10px] leading-tight text-[#777F79] italic line-clamp-1">
                  {status.desc}
                </p>
              </div>
            </div>
          );
        })()}

        {/* Card 4: Silo Pakan */}
        <div className="farm-card p-5 bg-white space-y-3 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-[#E5E7E2] group cursor-pointer">
          <div className="flex items-center justify-between text-[#777F79]">
            <span className="text-xs font-bold uppercase tracking-wider group-hover:text-[#34443B] transition-colors">
              Silo Pakan
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#D88B45]/10 flex items-center justify-center text-[#D88B45] group-hover:scale-110 transition-transform">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-serif font-bold text-[#252B27] group-hover:text-[#34443B] transition-colors">
              {isConnected ? sensor.capacity_pct : "--"}
            </span>
            <span className="text-xs text-[#777F79] font-medium">%</span>
          </div>
          {/* Animated Feed Level Bar */}
          <div className="space-y-1 pt-1">
            <div className="w-full bg-[#E5E7E2]/70 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  sensor.capacity_pct < 20 ? "bg-[#C65348] animate-pulse" : "bg-[#D88B45]"
                }`}
                style={{ width: `${Math.min(100, Math.max(5, sensor.capacity_pct))}%` }}
              />
            </div>
            <div className="text-[10px] text-[#777F79] flex items-center justify-between font-mono">
              <span>Jarak: {sensor.distance}cm</span>
              <span className={sensor.capacity_pct < 20 ? "text-[#C65348] font-bold" : "text-[#68776A]"}>
                {sensor.capacity_pct < 20 ? "REFILL" : "CUKUP"}
              </span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Card 5: Level Air Minum */}
        <div className="farm-card p-5 bg-white space-y-3 rounded-2xl hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-[#E5E7E2] group cursor-pointer">
          <div className="flex items-center justify-between text-[#777F79]">
            <span className="text-xs font-bold uppercase tracking-wider group-hover:text-[#34443B] transition-colors">
              Level Air Minum
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#0284C7]/10 flex items-center justify-center text-[#0284C7] group-hover:scale-110 transition-transform">
              <Waves className={`w-4 h-4 ${sensor.pump_status ? "animate-pulse" : ""}`} />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-serif font-bold text-[#252B27] group-hover:text-[#34443B] transition-colors">
              {isConnected ? sensor.water_pct : "--"}
            </span>
            <span className="text-xs text-[#777F79] font-medium">%</span>
          </div>
          {/* Animated Water Level Bar */}
          <div className="space-y-1 pt-1">
            <div className="w-full bg-[#E5E7E2]/70 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] rounded-full transition-all duration-700 ease-out"
                style={{ width: `${Math.min(100, Math.max(5, sensor.water_pct))}%` }}
              />
            </div>
            <div className="text-[10px] text-[#777F79] flex items-center justify-between font-mono">
              <span>Jarak: {sensor.water_distance}cm</span>
              <span className={sensor.water_pct < 20 ? "text-[#C65348] font-bold animate-pulse" : "text-[#0284C7] font-bold"}>
                {sensor.water_pct < 20 ? "KRITIS" : "MELIMPAH"}
              </span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. ACTUATOR CONTROL STATION (DENGAN 3D DIGITAL TWIN TOGGLE) */}
      <div className="farm-card p-6 bg-white space-y-6 rounded-2xl border border-[#E5E7E2] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7E2]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-lg font-bold text-[#252B27]">
                Stasiun Kontrol Aktuator & Saklar Relay
              </h3>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F5F5F2] text-[#68776A] border border-[#E5E7E2]">
                {isAuto ? "OTOMATIS (SENSOR-DRIVEN)" : "MANUAL OVERRIDE"}
              </span>
            </div>
            <p className="text-xs text-[#777F79] mt-0.5">
              Kendalikan perangkat kandang secara instan melalui saklar tombol atau interaksi langsung pada model kandang 3D.
            </p>
          </div>

          {/* View Switcher: 2D Classic Controls vs 3D Digital Twin (Progressive Disclosure) */}
          <div className="flex items-center gap-1 p-1 bg-[#F5F5F2] border border-[#E5E7E2] rounded-lg text-xs font-medium self-start sm:self-center">
            <button
              type="button"
              onClick={() => setControlView("2d")}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                controlView === "2d"
                  ? "bg-[#34443B] text-white shadow-2xs font-semibold"
                  : "text-[#68776A] hover:text-[#252B27]"
              }`}
            >
              2D Classic
            </button>
            <button
              type="button"
              onClick={() => setControlView("3d")}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
                controlView === "3d"
                  ? "bg-[#D88B45] text-white shadow-2xs font-semibold"
                  : "text-[#68776A] hover:text-[#252B27]"
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Digital Twin</span>
            </button>
          </div>
        </div>

        {/* ─── TAMPILAN 3D DIGITAL TWIN INTERAKTIF ─── */}
        {controlView === "3d" ? (
          <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
            {/* 3D Isometric Canvas Area */}
            <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl bg-gradient-to-b from-[#252B27] via-[#34443B] to-[#1E2521] border border-[#E5E7E2] overflow-hidden shadow-inner flex items-center justify-center p-4">
              {/* Background Atmospheric Grid & Lights */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:28px_28px] opacity-40 pointer-events-none" />
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-[11px] font-mono text-white/80 bg-black/40 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#55836A] animate-ping" />
                <span>ESP32 Digital Twin • Live Synced</span>
              </div>

              {/* Helper Legend on Right */}
              <div className="absolute top-4 right-4 z-10 hidden sm:flex flex-col gap-1.5 text-[10px] font-mono text-white/70 bg-black/40 p-2.5 rounded-xl border border-white/10 backdrop-blur-md max-w-[200px]">
                <span className="font-bold text-[#D88B45] uppercase tracking-wider flex items-center gap-1">
                  <MousePointer className="w-3 h-3" />
                  <span>Objek Interaktif:</span>
                </span>
                <span>• Klik <strong>Kipas</strong>: Saklar ON/OFF</span>
                <span>• Klik <strong>Tandon</strong>: Pompa ON/OFF</span>
                <span>• Klik <strong>Silo</strong>: Beri Pakan (2.5s)</span>
              </div>

              {/* 3D Isometric Cutaway Barn SVG Model */}
              <svg 
                viewBox="0 0 800 480" 
                className="w-full h-full max-w-3xl filter drop-shadow-2xl select-none"
              >
                <defs>
                  {/* Gradients */}
                  <linearGradient id="roofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C65348" />
                    <stop offset="100%" stopColor="#8C2C24" />
                  </linearGradient>
                  <linearGradient id="floorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8C7355" />
                    <stop offset="100%" stopColor="#5E4C37" />
                  </linearGradient>
                  <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0284C7" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="grainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                </defs>

                {/* Ground Platform Shadow */}
                <polygon points="400,100 720,240 400,380 80,240" fill="#000000" opacity="0.3" />

                {/* Coop Floor (Sekam / Bedding) */}
                <polygon points="400,110 700,240 400,370 100,240" fill="url(#floorGrad)" stroke="#A88B68" strokeWidth="2" />

                {/* Back Walls */}
                <polygon points="100,240 400,110 400,20 100,150" fill="#2E3832" stroke="#415247" strokeWidth="2" />
                <polygon points="400,110 700,240 700,150 400,20" fill="#3D4A42" stroke="#4D5E53" strokeWidth="2" />

                {/* Wooden Rafter Trusses */}
                <line x1="400" y1="20" x2="400" y2="110" stroke="#8C7355" strokeWidth="4" />
                <line x1="250" y1="85" x2="250" y2="175" stroke="#8C7355" strokeWidth="3" />
                <line x1="550" y1="85" x2="550" y2="175" stroke="#8C7355" strokeWidth="3" />

                {/* ─── 1. INTERACTIVE 3D OBJECT: EXHAUST FAN (RELAY 1) ─── */}
                <g 
                  onClick={handleToggleFan}
                  onMouseEnter={() => setHovered3dPart("fan")}
                  onMouseLeave={() => setHovered3dPart(null)}
                  className="cursor-pointer group"
                >
                  {/* Fan Mount Frame on Back Wall */}
                  <circle cx="250" cy="130" r="32" fill="#1C2420" stroke={hovered3dPart === "fan" ? "#D88B45" : "#4A5D52"} strokeWidth={hovered3dPart === "fan" ? "3" : "2"} />
                  {/* Fan Blades (Animated rotation when ON) */}
                  <g className={sensor.fan_status ? "animate-spin origin-[250px_130px]" : ""}>
                    <path d="M 250 130 Q 240 105 250 102 Q 260 105 250 130" fill={sensor.fan_status ? "#55836A" : "#68776A"} />
                    <path d="M 250 130 Q 275 120 278 130 Q 275 140 250 130" fill={sensor.fan_status ? "#55836A" : "#68776A"} />
                    <path d="M 250 130 Q 260 155 250 158 Q 240 155 250 130" fill={sensor.fan_status ? "#55836A" : "#68776A"} />
                    <path d="M 250 130 Q 225 140 222 130 Q 225 120 250 130" fill={sensor.fan_status ? "#55836A" : "#68776A"} />
                    <circle cx="250" cy="130" r="7" fill="#252B27" />
                  </g>

                  {/* Wind / Airflow Stream Lines when Fan is ON */}
                  {sensor.fan_status && (
                    <g opacity="0.75" className="animate-pulse">
                      <path d="M 210 120 Q 170 115 130 140" stroke="#34D399" strokeWidth="2.5" fill="none" strokeDasharray="6 4" />
                      <path d="M 210 135 Q 160 140 120 160" stroke="#34D399" strokeWidth="2.5" fill="none" strokeDasharray="6 4" />
                      <path d="M 210 150 Q 180 165 140 180" stroke="#34D399" strokeWidth="2" fill="none" strokeDasharray="6 4" />
                    </g>
                  )}

                  {/* Fan Label Tag */}
                  <rect x="200" y="70" width="100" height="22" rx="4" fill="#252B27" stroke={sensor.fan_status ? "#55836A" : "#68776A"} strokeWidth="1" />
                  <text x="250" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
                    KIPAS: {sensor.fan_status ? "ON" : "OFF"}
                  </text>
                </g>

                {/* ─── 2. INTERACTIVE 3D OBJECT: WATER TANDON & PUMP (RELAY 2) ─── */}
                <g 
                  onClick={handleTogglePump}
                  onMouseEnter={() => setHovered3dPart("pump")}
                  onMouseLeave={() => setHovered3dPart(null)}
                  className="cursor-pointer group"
                >
                  {/* Water Tank Base Stand */}
                  <rect x="580" y="170" width="50" height="40" fill="#252B27" rx="3" stroke="#4A5D52" />
                  {/* Transparent Tank Cylinder */}
                  <rect x="580" y="90" width="50" height="80" rx="6" fill="#1E293B" stroke={hovered3dPart === "pump" ? "#D88B45" : "#38BDF8"} strokeWidth={hovered3dPart === "pump" ? "3" : "2"} />
                  {/* Dynamic Water Volume Height based on sensor.water_pct */}
                  <rect 
                    x="582" 
                    y={170 - (sensor.water_pct / 100) * 76} 
                    width="46" 
                    height={(sensor.water_pct / 100) * 76} 
                    fill="url(#waterGrad)" 
                    rx="4"
                    className={sensor.pump_status ? "animate-pulse" : ""}
                  />
                  {/* Water Water Pipe running to drinker */}
                  <path d="M 580 190 L 520 220 L 520 260" stroke="#0284C7" strokeWidth="3" fill="none" />
                  {sensor.pump_status && (
                    <circle cx="520" cy="240" r="3" fill="#38BDF8" className="animate-ping" />
                  )}

                  {/* Water Tank Label Tag */}
                  <rect x="555" y="55" width="100" height="22" rx="4" fill="#252B27" stroke={sensor.pump_status ? "#0284C7" : "#68776A"} strokeWidth="1" />
                  <text x="605" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
                    AIR: {sensor.water_pct}% {sensor.pump_status ? "(ISI)" : ""}
                  </text>
                </g>

                {/* ─── 3. INTERACTIVE 3D OBJECT: FEED SILO & SERVO (GPIO 13) ─── */}
                <g 
                  onClick={handleDispenseFeed}
                  onMouseEnter={() => setHovered3dPart("feed")}
                  onMouseLeave={() => setHovered3dPart(null)}
                  className="cursor-pointer group"
                >
                  {/* Silo Hopper Cone */}
                  <polygon points="370,140 430,140 405,190 395,190" fill="#334155" stroke={hovered3dPart === "feed" ? "#D88B45" : "#F59E0B"} strokeWidth={hovered3dPart === "feed" ? "3" : "2"} />
                  {/* Dynamic Grain Fill level */}
                  <polygon 
                    points={`375,${140 + (100 - sensor.capacity_pct) * 0.4} 425,${140 + (100 - sensor.capacity_pct) * 0.4} 405,190 395,190`} 
                    fill="url(#grainGrad)" 
                  />
                  {/* Servo Valve (GPIO 13) */}
                  <rect x="393" y="190" width="14" height="10" fill={sensor.feed_status ? "#D88B45" : "#64748B"} rx="2" />
                  
                  {/* Feed Dispensing Particles stream when servo is OPEN */}
                  {sensor.feed_status && (
                    <g className="animate-pulse">
                      <circle cx="400" cy="210" r="2.5" fill="#F59E0B" />
                      <circle cx="398" cy="225" r="2" fill="#D97706" />
                      <circle cx="402" cy="240" r="2.5" fill="#F59E0B" />
                    </g>
                  )}

                  {/* Feed Silo Label Tag */}
                  <rect x="350" y="105" width="100" height="22" rx="4" fill="#252B27" stroke={sensor.feed_status ? "#D88B45" : "#68776A"} strokeWidth="1" />
                  <text x="400" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
                    PAKAN: {sensor.capacity_pct}%
                  </text>
                </g>

                {/* ─── 4. TELEMETRY FLOATING HUD PINS IN 3D SPACE ─── */}
                {/* DHT11 Temperature Pin (Center Air) */}
                <g transform="translate(340, 260)">
                  <rect x="0" y="0" width="120" height="28" rx="14" fill="#000000" fillOpacity="0.75" stroke="#E5E7E2" strokeWidth="1" />
                  <circle cx="14" cy="14" r="6" fill="#D88B45" />
                  <text x="26" y="18" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    DHT11: {sensor.temperature}°C / {sensor.humidity}%
                  </text>
                </g>

                {/* MQ Gas Sensor Pin (Floor Litter) */}
                <g transform="translate(200, 310)">
                  <rect x="0" y="0" width="115" height="28" rx="14" fill="#000000" fillOpacity="0.75" stroke={sensor.gas > 400 ? "#C65348" : "#55836A"} strokeWidth="1" />
                  <circle cx="14" cy="14" r="6" fill={sensor.gas > 400 ? "#C65348" : "#55836A"} />
                  <text x="26" y="18" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    GAS: {sensor.gas} RAW
                  </text>
                </g>
              </svg>
            </div>

            {/* Interactive Control Quick-Bar below 3D Model */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={handleToggleFan}
                disabled={loadingDevice === "fan"}
                className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  sensor.fan_status
                    ? "bg-[#C65348]/10 border-[#C65348] text-[#C65348] hover:bg-[#C65348]/20"
                    : "bg-[#F5F5F2] border-[#E5E7E2] text-[#252B27] hover:border-[#34443B]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Wind className={`w-4 h-4 ${sensor.fan_status ? "animate-spin" : ""}`} />
                  <span>Kipas Ekshaust (Relay 1)</span>
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white">
                  {sensor.fan_status ? "MATIKAN" : "NYALAKAN"}
                </span>
              </button>

              <button
                onClick={handleTogglePump}
                disabled={loadingDevice === "pump"}
                className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  sensor.pump_status
                    ? "bg-[#C65348]/10 border-[#C65348] text-[#C65348] hover:bg-[#C65348]/20"
                    : "bg-[#F5F5F2] border-[#E5E7E2] text-[#252B27] hover:border-[#34443B]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Waves className={`w-4 h-4 ${sensor.pump_status ? "animate-pulse" : ""}`} />
                  <span>Pompa Air (Relay 2)</span>
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white">
                  {sensor.pump_status ? "MATIKAN" : "NYALAKAN"}
                </span>
              </button>

              <button
                onClick={handleDispenseFeed}
                disabled={loadingDevice === "feed"}
                className="p-3 rounded-xl border border-[#D88B45]/40 bg-[#D88B45]/10 hover:bg-[#D88B45]/20 text-[#D88B45] text-xs font-semibold flex items-center justify-between transition-all cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <span>Dispenser Pakan (Servo)</span>
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#D88B45]">
                  DISPENSE 2.5S
                </span>
              </button>
            </div>
          </div>
        ) : (
          /* ─── TAMPILAN 2D CLASSIC CONTROLS (TACTILE & INTERACTIVE HARDWARE SWITCHES) ─── */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-150">
            {/* Actuator 1: Kipas Exhaust */}
            <div className={`p-5 rounded-2xl border transition-all duration-300 space-y-4 hover:shadow-md ${
              sensor.fan_status 
                ? "bg-white border-[#55836A] shadow-xs" 
                : "bg-[#F5F5F2]/50 border-[#E5E7E2]"
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    sensor.fan_status ? "bg-[#55836A] text-white shadow-xs" : "bg-white text-[#777F79] border border-[#E5E7E2]"
                  }`}>
                    <Wind className={`w-5 h-5 ${sensor.fan_status ? "animate-spin" : ""}`} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#252B27]">Kipas Exhaust</h4>
                    <span className="text-[10px] font-mono text-[#777F79]">Relay 1 • GPIO 23</span>
                  </div>
                </div>

                {/* Hardware Sliding Toggle Switch */}
                <button
                  type="button"
                  onClick={handleToggleFan}
                  disabled={loadingDevice === "fan"}
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                    sensor.fan_status ? "bg-[#55836A]" : "bg-stone-300"
                  }`}
                  aria-label="Toggle Kipas"
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    sensor.fan_status ? "translate-x-6" : "translate-x-0"
                  }`} />
                </button>
              </div>

              <p className="text-xs text-[#777F79] leading-relaxed">
                Mendinginkan kandang otomatis bila suhu &gt; 32°C atau membuang akumulasi gas bila &gt; 400 RAW.
              </p>

              <button
                onClick={handleToggleFan}
                disabled={loadingDevice === "fan"}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all btn-tactile cursor-pointer shadow-xs ${
                  sensor.fan_status
                    ? "bg-[#C65348] text-white hover:bg-[#AB443A]"
                    : "bg-[#34443B] text-white hover:bg-[#252B27]"
                }`}
              >
                {loadingDevice === "fan" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Power className="w-4 h-4" />
                )}
                <span>{sensor.fan_status ? "Matikan Kipas" : "Nyalakan Kipas"}</span>
              </button>
            </div>

            {/* Actuator 2: Pompa Air */}
            <div className={`p-5 rounded-2xl border transition-all duration-300 space-y-4 hover:shadow-md ${
              sensor.pump_status 
                ? "bg-white border-[#0284C7] shadow-xs" 
                : "bg-[#F5F5F2]/50 border-[#E5E7E2]"
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    sensor.pump_status ? "bg-[#0284C7] text-white shadow-xs" : "bg-white text-[#777F79] border border-[#E5E7E2]"
                  }`}>
                    <Waves className={`w-5 h-5 ${sensor.pump_status ? "animate-pulse" : ""}`} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#252B27]">Pompa Air Minum</h4>
                    <span className="text-[10px] font-mono text-[#777F79]">Relay 2 • GPIO 22</span>
                  </div>
                </div>

                {/* Hardware Sliding Toggle Switch */}
                <button
                  type="button"
                  onClick={handleTogglePump}
                  disabled={loadingDevice === "pump"}
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                    sensor.pump_status ? "bg-[#0284C7]" : "bg-stone-300"
                  }`}
                  aria-label="Toggle Pompa"
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    sensor.pump_status ? "translate-x-6" : "translate-x-0"
                  }`} />
                </button>
              </div>

              <p className="text-xs text-[#777F79] leading-relaxed">
                Mengalirkan suplai air bersih ke tandon minum bila kapasitas &lt; 20% dan mati saat &gt; 85%.
              </p>

              <button
                onClick={handleTogglePump}
                disabled={loadingDevice === "pump"}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all btn-tactile cursor-pointer shadow-xs ${
                  sensor.pump_status
                    ? "bg-[#C65348] text-white hover:bg-[#AB443A]"
                    : "bg-[#34443B] text-white hover:bg-[#252B27]"
                }`}
              >
                {loadingDevice === "pump" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Power className="w-4 h-4" />
                )}
                <span>{sensor.pump_status ? "Matikan Pompa" : "Nyalakan Pompa"}</span>
              </button>
            </div>

            {/* Actuator 3: Dispenser Pakan */}
            <div className={`p-5 rounded-2xl border transition-all duration-300 space-y-4 hover:shadow-md ${
              sensor.feed_status 
                ? "bg-white border-[#D88B45] shadow-xs" 
                : "bg-[#F5F5F2]/50 border-[#E5E7E2]"
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    sensor.feed_status ? "bg-[#D88B45] text-white shadow-xs animate-bounce" : "bg-white text-[#D88B45] border border-[#E5E7E2]"
                  }`}>
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#252B27]">Dispenser Pakan</h4>
                    <span className="text-[10px] font-mono text-[#777F79]">Servo SG90 • GPIO 13</span>
                  </div>
                </div>

                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                  sensor.feed_status ? "bg-[#D88B45] text-white animate-pulse" : "bg-stone-200 text-[#777F79]"
                }`}>
                  {sensor.feed_status ? "BUKA (90°)" : "SIAGA (0°)"}
                </span>
              </div>

              <p className="text-xs text-[#777F79] leading-relaxed">
                Motor servo PWM membuka corong silo selama 2.5 detik lalu otomatis menutup kembali secara non-blocking.
              </p>

              <button
                onClick={handleDispenseFeed}
                disabled={loadingDevice === "feed"}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#D88B45] hover:bg-[#C27835] text-white flex items-center justify-center gap-2 transition-all shadow-xs btn-tactile cursor-pointer"
              >
                {loadingDevice === "feed" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Zap className="w-4 h-4" />
                )}
                <span>Beri Pakan Sekarang (2.5 Detik)</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. TELEMETRY TRENDS CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="farm-card p-6 bg-white space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
            <div>
              <h4 className="font-serif font-bold text-sm text-[#252B27]">Tren Suhu & Kelembapan</h4>
              <p className="text-[11px] text-[#777F79]">Sensor DHT11 (GPIO 4)</p>
            </div>
            <div className="text-right text-xs font-mono font-bold">
              <span className="text-[#D88B45]">{sensor.temperature}°C</span>
              <span className="text-stone-300 mx-1.5">/</span>
              <span className="text-[#55836A]">{sensor.humidity}%</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D88B45" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#D88B45" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorHum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#55836A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#55836A" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F2ED" />
                <XAxis dataKey="timeFormatted" stroke="#777F79" fontSize={10} tickLine={false} />
                <YAxis stroke="#777F79" fontSize={10} tickLine={false} domain={[15, 45]} />
                <Tooltip />
                <Area type="monotone" dataKey="temperature" name="Suhu (°C)" stroke="#D88B45" strokeWidth={2} fill="url(#colorTemp)" />
                <Area type="monotone" dataKey="humidity" name="Kelembapan (%)" stroke="#55836A" strokeWidth={1.5} fill="url(#colorHum)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="farm-card p-6 bg-white space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
            <div>
              <h4 className="font-serif font-bold text-sm text-[#252B27]">Tren Emisi Gas Amonia</h4>
              <p className="text-[11px] text-[#777F79]">Sensor MQ Gas (GPIO 34)</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#C65348]">{sensor.gas} RAW</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F2ED" />
                <XAxis dataKey="timeFormatted" stroke="#777F79" fontSize={10} tickLine={false} />
                <YAxis stroke="#777F79" fontSize={10} tickLine={false} domain={[200, 600]} />
                <Tooltip />
                <Line type="monotone" dataKey="gas" name="Gas (RAW)" stroke="#C65348" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 5. COMMAND & AUDIT LOG TABLE */}
      <div className="farm-card p-6 bg-white space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#34443B]" />
            <h4 className="font-serif font-bold text-sm text-[#252B27]">Riwayat Perintah & Aktivasi Aktuator</h4>
          </div>
          <span className="text-xs text-[#777F79] font-mono">Total Aktivitas: {commandLogs.length}</span>
        </div>

        {commandLogs.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#777F79]">
            Belum ada perintah manual yang dieksekusi pada sesi ini.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-[#E5E7E2]">
              <thead className="bg-[#F5F5F2] font-semibold text-[#252B27]">
                <tr>
                  <th className="p-3 border-b border-[#E5E7E2]">Waktu</th>
                  <th className="p-3 border-b border-[#E5E7E2]">Perangkat</th>
                  <th className="p-3 border-b border-[#E5E7E2]">Aksi</th>
                  <th className="p-3 border-b border-[#E5E7E2]">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7E2]">
                {commandLogs.slice(-10).reverse().map((log) => (
                  <tr key={log.id}>
                    <td className="p-3 font-mono text-[#777F79]">{log.timestamp}</td>
                    <td className="p-3 font-semibold uppercase">{log.device}</td>
                    <td className="p-3">{log.action}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.status === "success" ? "bg-[#55836A]/15 text-[#55836A]" : "bg-[#C65348]/15 text-[#C65348]"
                      }`}>
                        {log.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
