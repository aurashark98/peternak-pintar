import React from "react";
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Package, 
  Waves, 
  Fan, 
  Cpu, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Activity,
  Layers,
  ArrowUpRight
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";
import { SensorData, AlertItem, HistoricalReading, NavMenu } from "../types";
import { calculateAmoniaPpm, getAmoniaStatus } from "../services/iotService";

interface OverviewPageProps {
  sensor: SensorData;
  isConnected: boolean;
  alerts: AlertItem[];
  history: HistoricalReading[];
  onNavigate: (menu: NavMenu) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  sensor,
  isConnected,
  alerts,
  history,
  onNavigate
}) => {
  // Environmental Analysis
  const isTempHigh = sensor.temperature > 32;
  const amoniaPpm = calculateAmoniaPpm(sensor.gas);
  const amoniaStatus = getAmoniaStatus(amoniaPpm);
  const isGasHigh = amoniaPpm >= 25;
  const isWaterLow = sensor.water_pct < 20;
  const isFeedLow = sensor.capacity_pct < 20;

  // Temperature Humidity Index (THI) for poultry heat stress assessment
  // Formula: THI = 0.8 * T + (RH / 100) * (T - 14.4) + 46.4
  const thi = Math.round(
    (0.8 * sensor.temperature + (sensor.humidity / 100) * (sensor.temperature - 14.4) + 46.4) * 10
  ) / 10;

  const thiStatus = 
    thi < 72 ? { label: "Kenyamanan Termal Optimal", color: "text-[#55836A]" } :
    thi < 79 ? { label: "Stres Panas Ringan (Waspada)", color: "text-[#D99A35]" } :
    { label: "Stres Panas Berat (Kritis)", color: "text-[#C65348]" };

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-[#252B27]">
      {/* ─── SECTION 1: ENVIRONMENTAL CONDITION EXECUTIVE BANNER ─── */}
      <div className="farm-card p-5 border-l-4 border-l-[#34443B] flex flex-col lg:flex-row lg:items-center justify-between gap-5 bg-white">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#777F79]">Status Iklim Kandang</span>
            <span className="text-stone-300">•</span>
            <span className={`text-[11px] font-bold ${thiStatus.color} flex items-center gap-1`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              THI {thi} — {thiStatus.label}
            </span>
          </div>

          <h2 className="text-base font-bold text-[#252B27] tracking-tight">
            Kandang Broiler Sektor A (Populasi 2,500 Ekor / Hari ke-24)
          </h2>

          <p className="text-xs text-[#68776A] leading-relaxed">
            {isGasHigh 
              ? `Peringatan emisi amonia tinggi (${sensor.gas} RAW). Kipas exhaust sirkulasi beroperasi aktif mengeluarkan akumulasi gas kotoran.`
              : isTempHigh
              ? `Suhu kandang (${sensor.temperature}°C) melampaui ambang batas 32°C. Sistem pendingin ventilasi aktif mengalirkan udara segar.`
              : `Seluruh mikroklimat kandang berada dalam rentang toleransi optimal. Kualitas pakan dan suplai air minum ayam tercukupi stabil.`}
          </p>
        </div>

        {/* Operational Summary Badges */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#E5E7E2]">
          <div className="px-3 py-2 rounded-md bg-[#F5F5F2] border border-[#E5E7E2] text-left">
            <div className="text-[10px] text-[#777F79] font-medium">Sistem Kontrol</div>
            <div className="text-xs font-bold text-[#252B27] uppercase mt-0.5">{sensor.mode} Mode</div>
          </div>

          <div className="px-3 py-2 rounded-md bg-[#F5F5F2] border border-[#E5E7E2] text-left">
            <div className="text-[10px] text-[#777F79] font-medium">Aktuator Aktif</div>
            <div className="text-xs font-bold text-[#252B27] mt-0.5">
              {[sensor.fan_status ? "Kipas" : null, sensor.pump_status ? "Pompa" : null, sensor.feed_status ? "Pakan" : null].filter(Boolean).join(", ") || "Semua Siaga"}
            </div>
          </div>

          <button
            onClick={() => onNavigate("control")}
            className="px-3.5 py-2 rounded-md bg-[#34443B] text-white hover:bg-[#252B27] text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
          >
            <span>Panel Kontrol</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ─── SECTION 2: HIERARCHICAL TELEMETRY SPLIT ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (7 cols): Climate & Air Quality */}
        <div className="lg:col-span-7 space-y-5">
          <div className="farm-card p-5">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E7E2]">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Parameter Mikroklimat Udara</h3>
                <p className="text-[11px] text-[#777F79]">Pembacaan sensor DHT11 & MQ Gas di zona ternak</p>
              </div>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F5F5F2] text-[#68776A] border border-[#E5E7E2]">
                GPIO 4 & GPIO 34
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* 1. Suhu Kandang */}
              <div className="p-4 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[#777F79] mb-2">
                  <span className="text-[11px] font-semibold">Suhu Udara</span>
                  <Thermometer className="w-4 h-4 text-[#D88B45]" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold font-mono text-[#252B27] tracking-tight">{sensor.temperature.toFixed(1)}</span>
                    <span className="text-xs font-semibold text-[#777F79]">°C</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#68776A] flex justify-between">
                    <span>Target: 24 - 30°C</span>
                    <span className={isTempHigh ? "text-[#C65348] font-bold" : "text-[#55836A] font-semibold"}>
                      {isTempHigh ? "Tinggi" : "Normal"}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Kelembapan Relatif */}
              <div className="p-4 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[#777F79] mb-2">
                  <span className="text-[11px] font-semibold">Kelembapan</span>
                  <Droplets className="w-4 h-4 text-[#68776A]" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold font-mono text-[#252B27] tracking-tight">{sensor.humidity}</span>
                    <span className="text-xs font-semibold text-[#777F79]">%</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#68776A] flex justify-between">
                    <span>Rentang: 50 - 70%</span>
                    <span className="text-[#55836A] font-semibold">Terkendali</span>
                  </div>
                </div>
              </div>

              {/* 3. Gas Amonia */}
              <div 
                className="p-4 rounded-md border flex flex-col justify-between"
                style={{ 
                  backgroundColor: `${amoniaStatus.color}0A`, 
                  borderColor: `${amoniaStatus.color}40` 
                }}
              >
                <div className="flex items-center justify-between text-[#777F79] mb-2">
                  <span className="text-[11px] font-semibold">Gas Amonia</span>
                  <Wind className="w-4 h-4" style={{ color: amoniaStatus.color }} />
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold font-mono text-[#252B27] tracking-tight">{amoniaPpm}</span>
                    <span className="text-xs font-semibold text-[#777F79]">PPM</span>
                    <span className="text-[10px] text-[#9BA39D] font-mono">({sensor.gas})</span>
                  </div>
                  <div className="mt-1 text-[11px] flex justify-between items-center">
                    <span className="text-[#68776A] text-[10px]">&lt;20 Ideal</span>
                    <span 
                      className="font-bold text-[10px] px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: `${amoniaStatus.color}1E`, color: amoniaStatus.color }}
                    >
                      {amoniaStatus.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mini Inline Trend Chart */}
            <div className="mt-5 pt-4 border-t border-[#E5E7E2]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-[#68776A]">Dinamika Suhu (°C) & Gas Amonia 30 Menit Terakhir</span>
                <button 
                  onClick={() => onNavigate("monitoring")}
                  className="text-[11px] text-[#34443B] hover:underline font-semibold flex items-center gap-0.5"
                >
                  <span>Grafik Lengkap</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

              <div className="h-28 w-full">
                {history.length < 2 ? (
                  <div className="h-full flex items-center justify-center text-xs text-[#777F79]">
                    Mengumpulkan data telemetri historis dari ESP32...
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history.slice(-18)} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D88B45" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#D88B45" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#E5E7E2" />
                      <XAxis dataKey="timeFormatted" tick={{ fontSize: 9, fill: "#777F79" }} axisLine={{ stroke: "#E5E7E2" }} />
                      <YAxis tick={{ fontSize: 9, fill: "#777F79" }} axisLine={{ stroke: "#E5E7E2" }} domain={['auto', 'auto']} />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: "#34443B",
                          borderColor: "#34443B",
                          borderRadius: "6px",
                          color: "#FFFFFF",
                          fontSize: "11px",
                          padding: "6px 10px"
                        }}
                      />
                      <Area type="monotone" dataKey="temperature" name="Suhu (°C)" stroke="#D88B45" strokeWidth={2} fill="url(#tempGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Consumables & Silo Inventory */}
        <div className="lg:col-span-5 space-y-5">
          <div className="farm-card p-5">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E7E2]">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Inventaris Pakan & Air Minum</h3>
                <p className="text-[11px] text-[#777F79]">Sensor ultrasonik silo pakan & tandon air</p>
              </div>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F5F5F2] text-[#68776A] border border-[#E5E7E2]">
                HC-SR04 x2
              </span>
            </div>

            <div className="space-y-4">
              {/* Silo Pakan Bar */}
              <div className="p-3.5 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#D88B45]" />
                    <span className="font-bold text-[#252B27]">Kapasitas Silo Pakan</span>
                  </div>
                  <span className="font-mono font-bold text-sm text-[#252B27]">{sensor.capacity_pct}%</span>
                </div>
                
                <div className="w-full bg-[#E5E7E2] h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      sensor.capacity_pct < 20 ? "bg-[#D99A35]" : "bg-[#34443B]"
                    }`}
                    style={{ width: `${sensor.capacity_pct}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] text-[#777F79] font-mono">
                  <span>Jarak Permukaan: {sensor.distance} cm</span>
                  <span>{isFeedLow ? "Jadwalkan Refill" : "Stok Cukup"}</span>
                </div>
              </div>

              {/* Tandon Air Minum Bar */}
              <div className="p-3.5 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Waves className="w-4 h-4 text-[#55836A]" />
                    <span className="font-bold text-[#252B27]">Level Tandon Air Minum</span>
                  </div>
                  <span className="font-mono font-bold text-sm text-[#252B27]">{sensor.water_pct}%</span>
                </div>
                
                <div className="w-full bg-[#E5E7E2] h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      sensor.water_pct < 20 ? "bg-[#C65348]" : "bg-[#55836A]"
                    }`}
                    style={{ width: `${sensor.water_pct}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] text-[#777F79] font-mono">
                  <span>Jarak Permukaan: {sensor.water_distance} cm</span>
                  <span>{sensor.pump_status ? "Pompa Mengisi Air..." : isWaterLow ? "Kritis (<20%)" : "Tercukupi"}</span>
                </div>
              </div>

              {/* Quick Operation Note */}
              <div className="p-3 rounded-md border border-[#E5E7E2] bg-white text-[11px] text-[#68776A] flex items-center justify-between">
                <span>Rerata Konsumsi Air Harian:</span>
                <span className="font-mono font-bold text-[#252B27]">~450 Liter / Hari</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── SECTION 3: ACTUATOR RUN-STATE & ACTIVE ALARMS ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Actuator Status Panel (7 cols) */}
        <div className="lg:col-span-7">
          <div className="farm-card p-5">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E7E2]">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Status Operasional Perangkat</h3>
                <p className="text-[11px] text-[#777F79]">Relay koil ekshaust fan, pompa suplai air, dan katup pakan servo</p>
              </div>
              <button 
                onClick={() => onNavigate("control")} 
                className="text-[11px] font-semibold text-[#34443B] hover:underline"
              >
                Atur Manual
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Fan */}
              <div className="p-3.5 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-[#777F79]">GPIO 23</span>
                    <span className={`w-2 h-2 rounded-full ${sensor.fan_status ? "bg-[#55836A]" : "bg-stone-300"}`} />
                  </div>
                  <div className="text-xs font-bold text-[#252B27]">Exhaust Fan Sirkulasi</div>
                  <div className="text-[11px] text-[#777F79] mt-0.5">
                    {sensor.fan_status ? "Berputar Aktif (ON)" : "Siaga / Mati (OFF)"}
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-[#E5E7E2] text-[10px] text-[#68776A]">
                  Pemicu: Suhu &gt; 32°C / Gas &gt; 400
                </div>
              </div>

              {/* Pump */}
              <div className="p-3.5 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-[#777F79]">GPIO 22</span>
                    <span className={`w-2 h-2 rounded-full ${sensor.pump_status ? "bg-[#55836A]" : "bg-stone-300"}`} />
                  </div>
                  <div className="text-xs font-bold text-[#252B27]">Pompa Suplai Air</div>
                  <div className="text-[11px] text-[#777F79] mt-0.5">
                    {sensor.pump_status ? "Mengisi Tandon (ON)" : "Siaga / Mati (OFF)"}
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-[#E5E7E2] text-[10px] text-[#68776A]">
                  Pemicu: Air &lt; 20%
                </div>
              </div>

              {/* Servo */}
              <div className="p-3.5 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/30 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-[#777F79]">GPIO 13</span>
                    <span className={`w-2 h-2 rounded-full ${sensor.feed_status ? "bg-[#D88B45]" : "bg-stone-300"}`} />
                  </div>
                  <div className="text-xs font-bold text-[#252B27]">Katup Pakan Servo</div>
                  <div className="text-[11px] text-[#777F79] mt-0.5">
                    {sensor.feed_status ? "Katup Terbuka (90°)" : "Katup Tertutup (0°)"}
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-[#E5E7E2] text-[10px] text-[#68776A]">
                  Durasi: 2.5 Detik per Pemicu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Active Farm Alarms & Warnings (5 cols) */}
        <div className="lg:col-span-5">
          <div className="farm-card p-5 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-[#E5E7E2]">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Peringatan Keamanan Aktif</h3>
                  <p className="text-[11px] text-[#777F79]">Daftar anomali batas toleransi mikroklimat</p>
                </div>
                <button 
                  onClick={() => onNavigate("notifications")} 
                  className="text-[11px] font-semibold text-[#34443B] hover:underline"
                >
                  Semua ({alerts.length})
                </button>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {alerts.length === 0 ? (
                  <div className="py-8 text-center text-xs text-[#777F79] flex flex-col items-center gap-1.5">
                    <CheckCircle2 className="w-5 h-5 text-[#55836A]" />
                    <span className="font-medium text-[#252B27]">Tidak Ada Peringatan Kritis</span>
                    <span className="text-[11px]">Seluruh parameter berada dalam ambang batas aman.</span>
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <div 
                      key={alert.id}
                      className={`p-2.5 rounded-md border text-xs flex items-start gap-2.5 ${
                        alert.severity === "critical"
                          ? "bg-[#C65348]/5 border-[#C65348]/20 text-[#C65348]"
                          : "bg-[#D99A35]/5 border-[#D99A35]/20 text-[#D99A35]"
                      }`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-current" />
                      <div className="space-y-0.5">
                        <div className="font-bold text-[#252B27]">{alert.title}</div>
                        <div className="text-[11px] text-[#68776A] leading-snug">{alert.description}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E7E2] flex items-center justify-between text-[11px] text-[#777F79]">
              <span>Konektivitas Firmware:</span>
              <span className="font-semibold text-[#34443B]">ESP32 Wi-Fi Socket Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
