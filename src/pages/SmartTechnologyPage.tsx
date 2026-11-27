import React from "react";
import {
  Cpu,
  ArrowRight,
  Activity,
  Server,
  Terminal
} from "lucide-react";
import { NavMenu } from "../types";
import iotTabletImg from "../assets/images/iot-tablet.jpg";

interface SmartTechnologyPageProps {
  onNavigate: (menu: NavMenu) => void;
  espIp: string;
}

export const SmartTechnologyPage: React.FC<SmartTechnologyPageProps> = ({ onNavigate, espIp }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#68776A]">
          <Cpu className="w-4 h-4 text-[#D88B45]" />
          <span>Arsitektur IoT & Hardware Edge</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#252B27] leading-tight">
          Teknologi Mikrokontroler ESP32 & Algoritma Otomasi Kandang
        </h1>
        <p className="text-base text-[#777F79] leading-relaxed">
          Menggunakan arsitektur edge computing yang tangguh dengan mikrokontroler ESP32 DevKit V1 dan bahasa MicroPython. Sistem tetap bekerja secara otonom mengontrol kipas dan pompa air meskipun jaringan lokal terputus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="relative rounded-2xl overflow-hidden border border-[#E5E7E2] shadow-sm">
          <img
            src={iotTabletImg}
            alt="Tablet IoT Monitoring in Coop"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252B27]/80 via-transparent to-transparent flex items-end p-6">
            <div className="text-white">
              <span className="text-[11px] font-mono text-[#D88B45] uppercase tracking-wider block">Edge Telemetry Station</span>
              <h4 className="font-serif text-lg font-bold">Sinkronisasi Data Real-Time Setiap 1.5 Detik</h4>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-[#E5E7E2] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#34443B] text-white flex items-center justify-center">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#252B27]">ESP32 DevKit V1 Gateway</h3>
              <p className="text-xs text-[#777F79]">Dual Core Xtensa 32-bit @ 240 MHz | MicroPython v1.22</p>
            </div>
          </div>

          <p className="text-xs text-[#777F79] leading-relaxed">
            Modul ESP32 bertindak sebagai pusat pemrosesan lokal (Edge Controller). Modul membaca seluruh sensor secara periodik, mengevaluasi aturan kontrol lokal (Local Closed-Loop Control), dan menjalankan server socket HTTP REST non-blocking.
          </p>

          <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2 text-xs font-mono">
            <div className="flex justify-between text-[#68776A]">
              <span>Active Gateway IP:</span>
              <span className="text-[#34443B] font-bold">{espIp}</span>
            </div>
            <div className="flex justify-between text-[#68776A]">
              <span>Firmware Stack:</span>
              <span className="text-[#252B27]">MicroPython + uasyncio</span>
            </div>
            <div className="flex justify-between text-[#68776A]">
              <span>Protocol:</span>
              <span className="text-[#252B27]">HTTP/1.1 REST JSON</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E7E2] shadow-sm space-y-6">
        <div>
          <span className="text-xs font-mono font-bold text-[#D88B45]">Hardware Pin Assignment</span>
          <h2 className="font-serif text-2xl font-bold text-[#252B27] mt-1">
            Matriks Pemetaan Pin GPIO & Periferal
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[#E5E7E2]">
            <thead className="bg-[#F5F5F2] text-[#252B27] font-serif uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3.5 border-b border-[#E5E7E2]">Komponen</th>
                <th className="p-3.5 border-b border-[#E5E7E2]">Tipe Perangkat</th>
                <th className="p-3.5 border-b border-[#E5E7E2]">Pin ESP32</th>
                <th className="p-3.5 border-b border-[#E5E7E2]">Mode Operasi</th>
                <th className="p-3.5 border-b border-[#E5E7E2]">Fungsi Sistem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2] text-[#252B27]">
              <tr>
                <td className="p-3.5 font-semibold">DHT11 Sensor</td>
                <td className="p-3.5 text-[#777F79]">Digital Single-Bus</td>
                <td className="p-3.5 font-mono font-bold text-[#34443B]">GPIO 4</td>
                <td className="p-3.5 font-mono">Internal Pull-Up</td>
                <td className="p-3.5">Membaca suhu (°C) dan kelembaban udara (%)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">MQ Gas Sensor</td>
                <td className="p-3.5 text-[#777F79]">Analog Sensor</td>
                <td className="p-3.5 font-mono font-bold text-[#34443B]">GPIO 34 (ADC1_CH6)</td>
                <td className="p-3.5 font-mono">12-bit ADC (0–4095)</td>
                <td className="p-3.5">Mendeteksi kadar gas amonia dan senyawa polutan</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Ultrasonic #1 (Pakan)</td>
                <td className="p-3.5 text-[#777F79]">HC-SR04 Timing</td>
                <td className="p-3.5 font-mono font-bold text-[#34443B]">Trig 5, Echo 18</td>
                <td className="p-3.5 font-mono">time_pulse_us</td>
                <td className="p-3.5">Mengukur jarak pakan & menghitung kapasitas silo (%)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Ultrasonic #2 (Air)</td>
                <td className="p-3.5 text-[#777F79]">HC-SR04 Timing</td>
                <td className="p-3.5 font-mono font-bold text-[#34443B]">Trig 19, Echo 21</td>
                <td className="p-3.5 font-mono">time_pulse_us</td>
                <td className="p-3.5">Mengukur level permukaan tandon air minum (%)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Relay 1 (Kipas Tunnel)</td>
                <td className="p-3.5 text-[#777F79]">Digital Output</td>
                <td className="p-3.5 font-mono font-bold text-[#55836A]">GPIO 23</td>
                <td className="p-3.5 font-mono">Active HIGH (1/0)</td>
                <td className="p-3.5">Saklar daya motor kipas exhaust pendingin kandang</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Relay 2 (Pompa Air)</td>
                <td className="p-3.5 text-[#777F79]">Digital Output</td>
                <td className="p-3.5 font-mono font-bold text-[#55836A]">GPIO 22</td>
                <td className="p-3.5 font-mono">Active HIGH (1/0)</td>
                <td className="p-3.5">Mengisi otomatis cadangan air ketika level &lt; 20%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Motor Servo Pakan</td>
                <td className="p-3.5 text-[#777F79]">PWM Actuator</td>
                <td className="p-3.5 font-mono font-bold text-[#D88B45]">GPIO 13</td>
                <td className="p-3.5 font-mono">PWM 50 Hz duty_u16</td>
                <td className="p-3.5">Membuka katup corong pakan 90°–180° secara terjadwal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E7E2] shadow-sm space-y-6">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[#34443B]" />
          <h2 className="font-serif text-2xl font-bold text-[#252B27]">
            Spesifikasi Endpoint REST API ESP32
          </h2>
        </div>

        <p className="text-xs text-[#777F79]">
          Frontend React berkomunikasi langsung dengan web server internal ESP32 melalui endpoint HTTP REST murni tanpa perantara cloud eksternal:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#55836A] bg-white px-2 py-0.5 rounded border border-[#E5E7E2]">
                GET /data
              </span>
              <span className="text-[10px] text-[#777F79]">Interval: 1.5 detik</span>
            </div>
            <p className="text-xs text-[#777F79]">
              Mengembalikan payload JSON seluruh pembacaan sensor dan status aktuator secara komprehensif.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#34443B] bg-white px-2 py-0.5 rounded border border-[#E5E7E2]">
                GET /fan?state=on|off
              </span>
              <span className="text-[10px] text-[#777F79]">Manual Override</span>
            </div>
            <p className="text-xs text-[#777F79]">
              Mengendalikan relay kipas secara manual di luar logika auto mode.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#34443B] bg-white px-2 py-0.5 rounded border border-[#E5E7E2]">
                GET /pump?state=on|off
              </span>
              <span className="text-[10px] text-[#777F79]">Manual Override</span>
            </div>
            <p className="text-xs text-[#777F79]">
              Mengendalikan pompa air langsung untuk pengisian tangki darurat.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#D88B45] bg-white px-2 py-0.5 rounded border border-[#E5E7E2]">
                GET /feed
              </span>
              <span className="text-[10px] text-[#777F79]">Pulse Trigger</span>
            </div>
            <p className="text-xs text-[#777F79]">
              Memicu rotasi servo dispenser pakan selama 1.5 detik lalu kembali ke posisi istirahat.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between p-8 rounded-xl bg-[#34443B] text-white gap-4">
        <div>
          <h4 className="font-serif text-lg font-bold">Uji Coba Perangkat Pada Halaman Monitoring</h4>
          <p className="text-xs text-[#C5CAC6] mt-1">Lihat telemetri live dan kendalikan kipas, pompa, serta pakan secara nyata.</p>
        </div>
        <button
          onClick={() => onNavigate("monitoring")}
          className="px-6 py-3 bg-[#D88B45] hover:bg-[#C27835] text-white text-xs font-semibold rounded-lg flex items-center gap-2 cursor-pointer"
        >
          <Activity className="w-4 h-4" />
          <span>Buka Live Monitoring</span>
        </button>
      </div>
    </div>
  );
};
