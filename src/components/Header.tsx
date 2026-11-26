import React, { useState } from "react";
import { 
  Menu, 
  Radio, 
  RefreshCw, 
  Cpu,
  Calendar,
  Clock,
  ExternalLink
} from "lucide-react";
import { SensorData, NavMenu } from "../types";

interface HeaderProps {
  currentMenu: NavMenu;
  onToggleMobileSidebar: () => void;
  isConnected: boolean;
  espIp: string;
  sensor: SensorData;
  onRefresh: () => void;
  onNavigateSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMenu,
  onToggleMobileSidebar,
  isConnected,
  espIp,
  sensor,
  onRefresh,
  onNavigateSettings
}) => {
  const [currentDateTime, setCurrentDateTime] = useState(() => new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pageTitles: Record<string, { title: string; subtitle: string }> = {
    overview: {
      title: "Overview Operasional",
      subtitle: "Ringkasan mikroklimat kandang, inventaris pakan & air, dan status aktuator"
    },
    monitoring: {
      title: "Live Monitoring Sensor",
      subtitle: "Telemetri multi-metrik real-time & analisis tren lingkungan"
    },
    control: {
      title: "Device Control & Actuation",
      subtitle: "Manajemen saklar otomasi dan kendali manual kipas, pompa, & katup pakan"
    },
    ai: {
      title: "AI Intelligence Center",
      subtitle: "Model analitis risiko termal, evaluasi amonia, dan rekomendasi operasional"
    },
    reports: {
      title: "Laporan & Log Riwayat",
      subtitle: "Audit iklim kandang harian, rekapitulasi data, dan berkas ekspor resmi"
    },
    notifications: {
      title: "Pusat Notifikasi & Alarm",
      subtitle: "Log peringatan ambang batas keamanan lingkungan dan sistem"
    },
    settings: {
      title: "Pengaturan Sistem & Gateway",
      subtitle: "Konfigurasi alamat gateway ESP32, ambang batas alarm, dan metadata kawanan"
    }
  };

  const currentMeta = pageTitles[currentMenu] || pageTitles.overview;

  const dateFormatted = currentDateTime.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  const timeFormatted = currentDateTime.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  return (
    <header className="h-16 bg-[#FFFFFF] border-b border-[#E5E7E2] px-4 md:px-6 flex items-center justify-between sticky top-0 z-20 select-none">
      {/* Left: Mobile Toggle & Page Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden p-1.5 text-[#68776A] hover:text-[#252B27] rounded-md hover:bg-[#F5F5F2]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-sm font-bold text-[#252B27] tracking-tight leading-tight flex items-center gap-2">
            <span>{currentMeta.title}</span>
            <span className="hidden lg:inline-block text-[11px] font-normal text-[#777F79]">
              • {currentMeta.subtitle}
            </span>
          </h1>
        </div>
      </div>

      {/* Right: Operational Status Bar */}
      <div className="flex items-center gap-3 text-xs">
        {/* Live Clock & Date */}
        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 text-[#68776A] font-mono text-[11px]">
          <Clock className="w-3.5 h-3.5 text-[#777F79]" />
          <span>{timeFormatted}</span>
          <span className="text-[#E5E7E2]">|</span>
          <span className="font-sans text-[11px] text-[#777F79]">{dateFormatted}</span>
        </div>

        {/* System Control Mode Pill */}
        <div className={`px-2.5 py-1 rounded-md font-semibold text-[11px] border flex items-center gap-1.5 ${
          sensor.mode === "auto"
            ? "bg-[#55836A]/10 text-[#55836A] border-[#55836A]/30"
            : "bg-[#D88B45]/10 text-[#D88B45] border-[#D88B45]/30"
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${sensor.mode === "auto" ? "bg-[#55836A]" : "bg-[#D88B45]"}`} />
          <span>MODE {sensor.mode.toUpperCase()}</span>
        </div>

        {/* ESP32 Gateway Pill (Click to open settings) */}
        <button
          onClick={onNavigateSettings}
          className="px-2.5 py-1 rounded-md border border-[#E5E7E2] hover:border-[#68776A] bg-[#FFFFFF] text-[#252B27] flex items-center gap-1.5 text-[11px] font-mono transition-colors"
          title="Buka Pengaturan Gateway"
        >
          <Radio className={`w-3.5 h-3.5 ${isConnected ? "text-[#55836A]" : "text-[#D99A35]"}`} />
          <span className="hidden md:inline font-sans text-[#777F79]">Gateway:</span>
          <span>{espIp}</span>
        </button>

        {/* Manual Refresh */}
        <button
          onClick={onRefresh}
          className="p-1.5 rounded-md border border-[#E5E7E2] hover:bg-[#F5F5F2] text-[#68776A] hover:text-[#252B27] transition-colors"
          title="Perbarui data telemetri"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
