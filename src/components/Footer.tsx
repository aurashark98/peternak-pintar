import React from "react";
import { NavMenu } from "../types";
import { ShieldCheck, Cpu, MapPin, Mail } from "lucide-react";
import logoImg from "../assets/images/logo.png";

interface FooterProps {
  onSelectMenu: (menu: NavMenu) => void;
  espIp: string;
  isConnected: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onSelectMenu, espIp, isConnected }) => {
  return (
    <footer className="bg-[#252B27] text-[#F5F5F2] border-t border-[#34443B] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#34443B]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={logoImg} 
                alt="Peternak Pintar Logo" 
                className="h-12 w-auto object-contain bg-white rounded-md p-1 shadow-xs"
              />
              <div>
                <h3 className="font-serif text-lg font-bold text-white">Peternak Pintar</h3>
                <p className="text-xs text-[#A2A9A3]">Smart Poultry Farm • Precision Agriculture</p>
              </div>
            </div>
            <p className="text-xs text-[#C5CAC6] leading-relaxed">
              Sistem manajemen peternakan ayam pedaging modern berbasis integrasi mikroklimat IoT, telemetri nirsentuh, aktuasi otomatis, dan kecerdasan buatan.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D88B45] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Standar Biosecurity Tier 1 Nasional</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Navigasi Platform
            </h4>
            <ul className="space-y-2.5 text-xs text-[#C5CAC6]">
              <li>
                <button onClick={() => onSelectMenu("home")} className="hover:text-white transition-colors cursor-pointer">
                  Beranda Utama
                </button>
              </li>
              <li>
                <button onClick={() => onSelectMenu("about")} className="hover:text-white transition-colors cursor-pointer">
                  Profil & Konsep Peternakan
                </button>
              </li>
              <li>
                <button onClick={() => onSelectMenu("management")} className="hover:text-white transition-colors cursor-pointer">
                  Manajemen Operasional Kandang
                </button>
              </li>
              <li>
                <button onClick={() => onSelectMenu("technology")} className="hover:text-white transition-colors cursor-pointer">
                  Arsitektur Teknologi & IoT
                </button>
              </li>
              <li>
                <button onClick={() => onSelectMenu("monitoring")} className="text-[#D88B45] font-semibold hover:underline cursor-pointer">
                  Live Monitoring Kandang (Telemetri)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectMenu("ai")} className="hover:text-white transition-colors cursor-pointer">
                  Analisis AI & Asisten Cerdas
                </button>
              </li>
              <li>
                <button onClick={() => onSelectMenu("reports")} className="hover:text-white transition-colors cursor-pointer">
                  Laporan Audit & Cetak Dokumen
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Spesifikasi Hardware
            </h4>
            <ul className="space-y-2.5 text-xs text-[#C5CAC6]">
              <li className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-[#D88B45]" />
                <span>ESP32 DevKit V1 (MicroPython)</span>
              </li>
              <li>DHT11: Suhu & Kelembaban (GPIO 4)</li>
              <li>MQ Gas Sensor: Amonia & Polutan (ADC GPIO 34)</li>
              <li>HC-SR04 #1: Silo Pakan Otomatis (Pin 5/18)</li>
              <li>HC-SR04 #2: Tandon Air Minum (Pin 19/21)</li>
              <li>Aktuator: Relay Kipas (23), Pompa (22), Servo (13)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Operational Gateway
            </h4>
            <div className="bg-[#1D221F] p-3.5 rounded border border-[#34443B] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#A2A9A3]">Status Koneksi:</span>
                <span className={`font-semibold flex items-center gap-1 ${isConnected ? "text-[#55836A]" : "text-[#D99A35]"}`}>
                  <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-[#55836A]" : "bg-[#D99A35]"}`} />
                  {isConnected ? "ONLINE" : "OFFLINE"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A2A9A3]">Host IP:</span>
                <span className="font-mono text-white text-[11px]">{espIp}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A2A9A3]">Interval Polling:</span>
                <span className="font-mono text-[#D88B45]">1.5 Detik</span>
              </div>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-[#A2A9A3]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D88B45]" />
                <span>Kawasan Agribisnis Terpadu, Indonesia</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D88B45]" />
                <span>telemetry@smartpoultryfarm.id</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A2A9A3] gap-4">
          <p>© 2026 Smart Poultry Farm Management System. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privasi Biosecurity</span>
            <span>Standar SNI Broiler</span>
            <span>MicroPython IoT Edge</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
