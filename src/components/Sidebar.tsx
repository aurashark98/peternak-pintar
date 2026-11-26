import React from "react";
import { 
  LayoutDashboard, 
  Activity, 
  Sliders, 
  BrainCircuit, 
  FileText, 
  Bell, 
  Settings, 
  Wifi, 
  WifiOff, 
  X,
  Warehouse
} from "lucide-react";
import { NavMenu } from "../types";

interface SidebarProps {
  currentMenu: NavMenu;
  onSelectMenu: (menu: NavMenu) => void;
  isConnected: boolean;
  espIp: string;
  unreadAlertsCount: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentMenu,
  onSelectMenu,
  isConnected,
  espIp,
  unreadAlertsCount,
  isOpenMobile,
  onCloseMobile
}) => {
  const primaryNavItems: Array<{ id: NavMenu; label: string; icon: React.ElementType; badge?: string | number | null }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "monitoring", label: "Live Monitoring", icon: Activity },
    { id: "control", label: "Device Control", icon: Sliders },
    { id: "ai", label: "AI Intelligence", icon: BrainCircuit, badge: "Analytics" },
    { id: "reports", label: "Reports", icon: FileText },
  ];

  const secondaryNavItems: Array<{ id: NavMenu; label: string; icon: React.ElementType; badge?: string | number | null }> = [
    { id: "notifications", label: "Notifications", icon: Bell, badge: unreadAlertsCount > 0 ? unreadAlertsCount : null },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const content = (
    <aside className="w-60 bg-[#FFFFFF] text-[#252B27] flex flex-col h-full border-r border-[#E5E7E2] select-none text-[13px]">
      {/* Brand Header */}
      <div className="h-16 px-5 border-b border-[#E5E7E2] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-[#34443B] text-white flex items-center justify-center shrink-0">
            <Warehouse className="w-4 h-4 text-[#D88B45]" />
          </div>
          <div>
            <div className="font-bold text-[13px] tracking-tight text-[#252B27] flex items-center gap-1 leading-none">
              <span>Smart Poultry</span>
              <span className="text-[10px] uppercase font-bold px-1 py-0.5 rounded bg-[#F5F5F2] text-[#68776A] border border-[#E5E7E2]">OS</span>
            </div>
            <div className="text-[10px] text-[#777F79] font-medium mt-1">Farm Management System</div>
          </div>
        </div>

        <button 
          onClick={onCloseMobile} 
          className="md:hidden text-[#777F79] hover:text-[#252B27] p-1 rounded-md hover:bg-[#F5F5F2]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Flock Batch Context Pill */}
      <div className="px-4 py-3 border-b border-[#E5E7E2] bg-[#F5F5F2]/50">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#777F79]">Lokasi Operasi</div>
        <div className="text-xs font-bold text-[#252B27] mt-0.5 truncate">Kandang Broiler Sektor A</div>
        <div className="text-[11px] text-[#68776A] flex items-center justify-between mt-1">
          <span>Batch #24</span>
          <span className="font-mono text-[10px] text-[#777F79]">2,500 Ekor</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#777F79]">
          Sistem Kandang
        </div>

        {primaryNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentMenu === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectMenu(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition-colors ${
                isActive
                  ? "bg-[#34443B] text-white shadow-xs font-semibold"
                  : "text-[#68776A] hover:bg-[#F5F5F2] hover:text-[#252B27]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? "text-[#D88B45]" : "text-[#777F79]"}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded border ${
                  isActive 
                    ? "bg-[#252B27] text-stone-200 border-[#68776A]" 
                    : "bg-[#F5F5F2] text-[#68776A] border-[#E5E7E2]"
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-4 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#777F79]">
          Administrasi
        </div>

        {secondaryNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentMenu === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectMenu(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium transition-colors ${
                isActive
                  ? "bg-[#34443B] text-white shadow-xs font-semibold"
                  : "text-[#68776A] hover:bg-[#F5F5F2] hover:text-[#252B27]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? "text-[#D88B45]" : "text-[#777F79]"}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#C65348] text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Gateway Hardware Telemetry Status */}
      <div className="p-3 border-t border-[#E5E7E2] bg-[#FFFFFF]">
        <div className="p-2.5 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/60 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#252B27]">ESP32 Gateway</span>
            <span className={`inline-flex items-center gap-1 font-bold text-[10px] px-1.5 py-0.2 rounded ${
              isConnected 
                ? "bg-[#55836A]/10 text-[#55836A]" 
                : "bg-[#D99A35]/15 text-[#D99A35]"
            }`}>
              <span className={isConnected ? "status-indicator-online" : "status-indicator-offline"} />
              {isConnected ? "ONLINE" : "DISCONNECTED"}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#68776A] truncate">
            {isConnected ? <Wifi className="w-3 h-3 text-[#55836A] shrink-0" /> : <WifiOff className="w-3 h-3 text-[#D99A35] shrink-0" />}
            <span className="truncate">{espIp}</span>
          </div>
          <div className="text-[10px] text-[#777F79] pt-1 border-t border-[#E5E7E2]/60 flex justify-between">
            <span>Firmware: MicroPython</span>
            <span>Port 80</span>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block h-screen shrink-0 sticky top-0">
        {content}
      </div>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
