import React, { useState } from "react";
import { 
  Fan, 
  Waves, 
  Package, 
  Cpu, 
  Power, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  History,
  ShieldCheck,
  Loader2,
  Sliders,
  AlertTriangle
} from "lucide-react";
import { SensorData, DeviceActionLog } from "../types";

interface SmartControlPageProps {
  sensor: SensorData;
  onSendCommand: (endpoint: string, device: "fan" | "pump" | "feed" | "mode", action: string) => Promise<boolean>;
  commandLogs: DeviceActionLog[];
}

export const SmartControlPage: React.FC<SmartControlPageProps> = ({
  sensor,
  onSendCommand,
  commandLogs
}) => {
  const [loadingDevice, setLoadingDevice] = useState<string | null>(null);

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
    await onSendCommand("/feed", "feed", "Buka dispenser pakan servo 2.5 detik");
    setLoadingDevice(null);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-[#252B27]">
      {/* ─── MASTER SYSTEM MODE SELECTOR ─── */}
      <div className="farm-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white">
        <div className="space-y-1 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#777F79]">Mode Operasi Kandang</span>
            <span className="text-stone-300">•</span>
            <span className={`text-[11px] font-bold ${isAuto ? "text-[#55836A]" : "text-[#D88B45]"}`}>
              {isAuto ? "Loop Otomasi Aktif" : "Manual Override Berjalan"}
            </span>
          </div>

          <h2 className="text-base font-bold text-[#252B27] tracking-tight">
            Kendali Aktuator & Saklar Otomasi Kandang
          </h2>

          <p className="text-xs text-[#68776A] leading-relaxed">
            {isAuto
              ? "Sistem beroperasi mandiri mengikuti ambang batas firmware ESP32 (Kipas otomatis ON jika suhu > 32°C atau gas > 400; Pompa otomatis ON jika air < 20%)."
              : "Mode manual aktif. Seluruh aktuator berada di bawah kendali supervisor kandang secara penuh."}
          </p>
        </div>

        {/* Master Mode Switch Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleMode}
            disabled={loadingDevice === "mode"}
            className={`px-4 py-2.5 rounded-md font-bold text-xs flex items-center gap-2 transition-colors border shadow-xs ${
              isAuto
                ? "bg-[#34443B] text-white border-[#34443B] hover:bg-[#252B27]"
                : "bg-[#D88B45] text-white border-[#D88B45] hover:bg-[#c27633]"
            }`}
          >
            {loadingDevice === "mode" ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Power className="w-4 h-4" />
            )}
            <span>{isAuto ? "MODE OTOMATIS (AUTO)" : "MODE MANUAL (OVERRIDE)"}</span>
          </button>
        </div>
      </div>

      {/* ─── THREE PRIMARY ACTUATORS ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 1. Kipas Exhaust (GPIO 23) */}
        <div className="farm-card p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                  sensor.fan_status ? "bg-[#55836A] text-white" : "bg-[#F5F5F2] text-[#777F79]"
                }`}>
                  <Fan className={`w-4 h-4 ${sensor.fan_status ? "animate-spin" : ""}`} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#252B27]">Exhaust Fan Sirkulasi</div>
                  <div className="text-[10px] font-mono text-[#777F79]">GPIO 23 • Relay 1</div>
                </div>
              </div>

              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                sensor.fan_status 
                  ? "bg-[#55836A]/10 text-[#55836A] border border-[#55836A]/20" 
                  : "bg-[#F5F5F2] text-[#777F79] border border-[#E5E7E2]"
              }`}>
                {sensor.fan_status ? "RUNNING" : "STOPPED"}
              </span>
            </div>

            <p className="text-xs text-[#68776A] leading-relaxed">
              Menghisap akumulasi udara panas dan gas amonia dari kotoran ayam keluar kandang.
            </p>

            <div className="p-3 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 text-xs text-[#68776A] space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Kondisi Saat Ini:</span>
                <span className={`font-bold ${sensor.fan_status ? "text-[#55836A]" : "text-[#777F79]"}`}>
                  {sensor.fan_status ? "Aktif Berputar" : "Mati / Siaga"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Pemicu Otomatis:</span>
                <span>Suhu &gt; 32°C / Gas &gt; 400</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Tipe Koil:</span>
                <span>Active HIGH (3.3V Logic)</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleToggleFan}
            disabled={loadingDevice === "fan"}
            className={`w-full py-2.5 px-3 rounded-md text-xs font-bold transition-colors flex items-center justify-center gap-2 border ${
              sensor.fan_status
                ? "bg-[#C65348] text-white border-[#C65348] hover:bg-[#b04339]"
                : "bg-[#34443B] text-white border-[#34443B] hover:bg-[#252B27]"
            }`}
          >
            {loadingDevice === "fan" ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Power className="w-4 h-4" />
            )}
            <span>{sensor.fan_status ? "Matikan Kipas Exhaust" : "Nyalakan Kipas Exhaust"}</span>
          </button>
        </div>

        {/* 2. Pompa Air Minum (GPIO 22) */}
        <div className="farm-card p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                  sensor.pump_status ? "bg-[#55836A] text-white" : "bg-[#F5F5F2] text-[#777F79]"
                }`}>
                  <Waves className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#252B27]">Pompa Suplai Air</div>
                  <div className="text-[10px] font-mono text-[#777F79]">GPIO 22 • Relay 2</div>
                </div>
              </div>

              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                sensor.pump_status 
                  ? "bg-[#55836A]/10 text-[#55836A] border border-[#55836A]/20" 
                  : "bg-[#F5F5F2] text-[#777F79] border border-[#E5E7E2]"
              }`}>
                {sensor.pump_status ? "PUMPING" : "STANDBY"}
              </span>
            </div>

            <p className="text-xs text-[#68776A] leading-relaxed">
              Mengalirkan suplai air bersih ke tandon minum ayam saat kapasitas air terdeteksi menyusut.
            </p>

            <div className="p-3 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 text-xs text-[#68776A] space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Kondisi Saat Ini:</span>
                <span className={`font-bold ${sensor.pump_status ? "text-[#55836A]" : "text-[#777F79]"}`}>
                  {sensor.pump_status ? "Mengisi Air" : "Mati / Siaga"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Pemicu Otomatis:</span>
                <span>Air &lt; 20% (Stop di &gt; 85%)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Level Tandon:</span>
                <span>{sensor.water_pct}% ({sensor.water_distance} cm)</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleTogglePump}
            disabled={loadingDevice === "pump"}
            className={`w-full py-2.5 px-3 rounded-md text-xs font-bold transition-colors flex items-center justify-center gap-2 border ${
              sensor.pump_status
                ? "bg-[#C65348] text-white border-[#C65348] hover:bg-[#b04339]"
                : "bg-[#34443B] text-white border-[#34443B] hover:bg-[#252B27]"
            }`}
          >
            {loadingDevice === "pump" ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Power className="w-4 h-4" />
            )}
            <span>{sensor.pump_status ? "Hentikan Pompa Air" : "Nyalakan Pompa Air"}</span>
          </button>
        </div>

        {/* 3. Dispenser Pakan (Servo GPIO 13) */}
        <div className="farm-card p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                  sensor.feed_status ? "bg-[#D88B45] text-white" : "bg-[#F5F5F2] text-[#777F79]"
                }`}>
                  <Package className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#252B27]">Dispenser Pakan Servo</div>
                  <div className="text-[10px] font-mono text-[#777F79]">GPIO 13 • PWM 50Hz</div>
                </div>
              </div>

              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                sensor.feed_status 
                  ? "bg-[#D88B45]/10 text-[#D88B45] border border-[#D88B45]/20" 
                  : "bg-[#F5F5F2] text-[#777F79] border border-[#E5E7E2]"
              }`}>
                {sensor.feed_status ? "DISPENSING" : "CLOSED"}
              </span>
            </div>

            <p className="text-xs text-[#68776A] leading-relaxed">
              Membuka katup pakan 90 derajat selama 2.5 detik menggunakan servo untuk menjatuhkan pakan ke wadah makan.
            </p>

            <div className="p-3 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 text-xs text-[#68776A] space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Status Katup:</span>
                <span className={`font-bold ${sensor.feed_status ? "text-[#D88B45]" : "text-[#777F79]"}`}>
                  {sensor.feed_status ? "Terbuka (90° Dispensing)" : "Tertutup (0° Standby)"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Sisa Stok Pakan:</span>
                <span>{sensor.capacity_pct}% ({sensor.distance} cm)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#777F79]">Resolusi Pulsa:</span>
                <span>duty_u16 (1638 ~ 4915)</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleDispenseFeed}
            disabled={loadingDevice === "feed" || sensor.feed_status}
            className="w-full py-2.5 px-3 rounded-md text-xs font-bold transition-colors bg-[#D88B45] text-white hover:bg-[#c27633] flex items-center justify-center gap-2 disabled:opacity-50 border border-[#D88B45]"
          >
            {loadingDevice === "feed" || sensor.feed_status ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Package className="w-4 h-4" />
            )}
            <span>{sensor.feed_status ? "Sedang Memberi Pakan..." : "Jatuhkan Pakan (2.5s)"}</span>
          </button>
        </div>
      </div>

      {/* ─── AUDIT COMMAND LOG TABLE ─── */}
      <div className="farm-card p-5 space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Audit Jejak Perintah Aktuator</h3>
            <p className="text-[11px] text-[#777F79]">Konfirmasi eksekusi HTTP REST API terhadap hardware ESP32</p>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F5F5F2] text-[#68776A] border border-[#E5E7E2]">
            Failsafe Verification
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5F2] border-b border-[#E5E7E2] text-[#777F79] font-bold uppercase text-[10px]">
              <tr>
                <th className="px-3 py-2">Timestamp</th>
                <th className="px-3 py-2">Perangkat</th>
                <th className="px-3 py-2">Aksi yang Dikirim</th>
                <th className="px-3 py-2">Status Respon ESP32</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2] font-mono text-[11px]">
              {commandLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-xs text-[#777F79] font-sans">
                    Belum ada riwayat perintah yang dieksekusi dalam sesi ini.
                  </td>
                </tr>
              ) : (
                commandLogs.slice(-6).reverse().map((log) => (
                  <tr key={log.id} className="hover:bg-[#F5F5F2]/60">
                    <td className="px-3 py-2 font-sans text-[#777F79]">{log.timestamp}</td>
                    <td className="px-3 py-2 font-bold uppercase text-[#252B27]">{log.device}</td>
                    <td className="px-3 py-2 text-[#68776A] font-sans">{log.action}</td>
                    <td className="px-3 py-2">
                      <span className={`inline-flex items-center gap-1 font-bold text-[10px] px-2 py-0.5 rounded ${
                        log.status === "success" 
                          ? "bg-[#55836A]/10 text-[#55836A]" 
                          : log.status === "failed" 
                          ? "bg-[#C65348]/10 text-[#C65348]" 
                          : "bg-[#D99A35]/15 text-[#D99A35]"
                      }`}>
                        {log.status === "success" && <CheckCircle2 className="w-3 h-3 text-[#55836A]" />}
                        {log.status === "failed" && <AlertCircle className="w-3 h-3 text-[#C65348]" />}
                        {log.status === "pending" && <Clock className="w-3 h-3 text-[#D99A35] animate-spin" />}
                        <span>{log.status.toUpperCase()}</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
