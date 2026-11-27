import React, { useState } from "react";
import {
  Activity,
  Menu,
  X,
  Server,
  CheckCircle2
} from "lucide-react";
import { NavMenu, SensorData } from "../types";
import { KNOWN_ESP_IPS, setSavedEspIp } from "../services/iotService";
import logoImg from "../assets/images/logo.png";

interface NavbarProps {
  currentMenu: NavMenu;
  onSelectMenu: (menu: NavMenu) => void;
  isConnected: boolean;
  espIp: string;
  onUpdateIp: (ip: string) => void;
  sensor: SensorData;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMenu,
  onSelectMenu,
  isConnected,
  espIp,
  onUpdateIp,
  sensor,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showIpModal, setShowIpModal] = useState(false);
  const [customIp, setCustomIp] = useState(espIp);

  const navLinks: { id: NavMenu; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Farm" },
    { id: "management", label: "Farm Management" },
    { id: "technology", label: "Smart Technology" },
    { id: "ai", label: "AI Intelligence" },
    { id: "reports", label: "Reports" },
  ];

  const handleApplyIp = (ip: string) => {
    onUpdateIp(ip);
    setSavedEspIp(ip);
    setShowIpModal(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#F5F5F2]/95 backdrop-blur-md border-b border-[#E5E7E2] w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Left: Brand Identity (Dipojokkan ke Kiri) */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-1.5 text-[#34443B] hover:text-[#252B27] cursor-pointer lg:hidden"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => onSelectMenu("home")}
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#DCDFD8] bg-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                  <img
                    src={logoImg}
                    alt="Peternak Pintar Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-serif text-[17px] font-bold text-[#252B27] tracking-tight group-hover:text-[#34443B] whitespace-nowrap">
                  Peternak Pintar
                </span>
              </div>
            </div>

            {/* Center: Navigation Links (Terpusat Seimbang di Tengah / Balanced) */}
            <div className="hidden lg:flex items-center justify-center flex-1 mx-4 xl:mx-8 gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const isActive = currentMenu === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => onSelectMenu(link.id)}
                    className={`text-[13px] tracking-wide transition-colors cursor-pointer py-1.5 px-1 relative whitespace-nowrap ${isActive
                      ? "text-[#252B27] font-semibold"
                      : "text-[#68776A] hover:text-[#252B27] font-normal"
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1 right-1 h-[2px] bg-[#34443B] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: IP Indicator & Pill CTA Button (Dipojokkan ke Kanan) */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              {/* Sleek IP Pill */}
              <button
                onClick={() => setShowIpModal(true)}
                title="Klik untuk konfigurasi IP ESP32"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E7E2] bg-white/80 text-[11px] font-mono text-[#34443B] hover:border-[#34443B] transition-colors shadow-2xs cursor-pointer"
              >
                <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-[#55836A] animate-pulse" : "bg-[#D99A35]"}`} />
                <span className="font-semibold">{espIp}</span>
                <span className="text-[9px] font-sans font-medium text-[#777F79] bg-[#F5F5F2] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  {isConnected ? "Online" : "Offline"}
                </span>
              </button>

              {/* Rounded-full Pill CTA Button */}
              <button
                onClick={() => onSelectMenu("monitoring")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer whitespace-nowrap ${currentMenu === "monitoring"
                  ? "bg-[#252B27] text-white hover:bg-[#1a1e1b]"
                  : "bg-[#D88B45] hover:bg-[#C27835] text-white active:scale-95"
                  }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Live Monitoring</span>
                {isConnected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E5E7E2] bg-white px-4 pt-3 pb-6 space-y-2">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-[#55836A]" : "bg-[#D99A35]"}`} />
                <span>ESP32: {espIp}</span>
              </div>
              <button
                onClick={() => {
                  setShowIpModal(true);
                  setMobileOpen(false);
                }}
                className="text-xs text-[#D88B45] font-semibold underline cursor-pointer"
              >
                Ganti IP
              </button>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onSelectMenu(link.id);
                  setMobileOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded text-sm font-medium cursor-pointer ${currentMenu === link.id
                  ? "bg-[#34443B] text-white"
                  : "text-[#252B27] hover:bg-[#F5F5F2]"
                  }`}
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => {
                onSelectMenu("monitoring");
                setMobileOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#D88B45] text-white rounded text-sm font-semibold mt-2 cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              Buka Live Monitoring Kandang
            </button>
          </div>
        )}
      </nav>

      {/* IP Switcher Modal */}
      {showIpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-lg border border-[#E5E7E2] shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5 text-[#34443B]" />
                <h3 className="font-serif text-lg font-bold text-[#252B27]">Koneksi ESP32 Gateway</h3>
              </div>
              <button
                onClick={() => setShowIpModal(false)}
                className="text-[#777F79] hover:text-[#252B27] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#777F79] mt-3">
              Pilih IP yang diberikan router/hotspot ke modul ESP32 saat terhubung ke Wi-Fi.
            </p>

            <div className="mt-4 space-y-2">
              <span className="text-xs font-semibold text-[#68776A] uppercase tracking-wider">
                Preset IP Dari Serial Monitor:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {KNOWN_ESP_IPS.map((ip) => (
                  <button
                    key={ip}
                    type="button"
                    onClick={() => {
                      setCustomIp(ip);
                      handleApplyIp(ip);
                    }}
                    className={`flex items-center justify-between px-3 py-2 text-xs font-mono rounded border transition-colors cursor-pointer ${espIp === ip
                      ? "border-[#34443B] bg-[#34443B] text-white font-bold"
                      : "border-[#E5E7E2] hover:border-[#34443B] bg-[#F5F5F2] text-[#252B27]"
                      }`}
                  >
                    <span>{ip}</span>
                    {espIp === ip && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold text-[#68776A] block mb-1">
                Atau Masukkan IP Manual:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customIp}
                  onChange={(e) => setCustomIp(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleApplyIp(customIp);
                    }
                  }}
                  placeholder="Contoh: 10.218.11.186"
                  className="flex-1 px-3 py-2 text-sm font-mono border border-[#E5E7E2] rounded focus:outline-none focus:border-[#34443B]"
                />
                <button
                  type="button"
                  onClick={() => handleApplyIp(customIp)}
                  className="px-4 py-2 bg-[#34443B] text-white text-xs font-semibold rounded hover:bg-[#252B27] cursor-pointer"
                >
                  Terapkan
                </button>
              </div>
            </div>

            <div className="mt-5 p-3 rounded bg-[#F5F5F2] border border-[#E5E7E2] text-xs space-y-1">
              <div className="flex justify-between text-[#68776A]">
                <span>Status Gateway:</span>
                <span className={`font-semibold ${isConnected ? "text-[#55836A]" : "text-[#D99A35]"}`}>
                  {isConnected ? "Terhubung & Polling Aktif" : "Mencari ESP32..."}
                </span>
              </div>
              <div className="flex justify-between text-[#68776A]">
                <span>Endpoint Data:</span>
                <span className="font-mono text-[#252B27]">http://{espIp}/data</span>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowIpModal(false)}
                className="px-4 py-1.5 text-xs font-medium text-[#68776A] hover:text-[#252B27] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
