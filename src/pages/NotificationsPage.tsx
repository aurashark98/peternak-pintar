import React, { useState } from "react";
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ShieldAlert, 
  Filter, 
  CheckCheck,
  Trash2
} from "lucide-react";
import { AlertItem, AlertSeverity } from "../types";

interface NotificationsPageProps {
  alerts: AlertItem[];
  onMarkAllRead: () => void;
  onClearAlerts: () => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({
  alerts,
  onMarkAllRead,
  onClearAlerts
}) => {
  const [filterSeverity, setFilterSeverity] = useState<"all" | AlertSeverity>("all");

  const filteredAlerts = filterSeverity === "all" 
    ? alerts 
    : alerts.filter(a => a.severity === filterSeverity);

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-[#252B27]">
      {/* ─── HEADER BAR ─── */}
      <div className="farm-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-[#252B27] flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#34443B]" />
            <span>Pusat Notifikasi & Riwayat Alarm Kandang</span>
          </h2>
          <p className="text-[11px] text-[#777F79]">Klasifikasi bahaya: Info, Peringatan (Warning), dan Bahaya Kritis</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Severity Filter Tabs */}
          <div className="inline-flex rounded-md border border-[#E5E7E2] bg-[#F5F5F2] p-0.5 text-xs">
            {(["all", "warning", "critical", "info", "system"] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setFilterSeverity(sev)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold capitalize transition-colors ${
                  filterSeverity === sev
                    ? "bg-[#34443B] text-white shadow-xs"
                    : "text-[#68776A] hover:text-[#252B27]"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          <button
            onClick={onMarkAllRead}
            className="p-1.5 rounded-md border border-[#E5E7E2] hover:bg-[#F5F5F2] text-[#68776A] hover:text-[#252B27]"
            title="Tandai semua terbaca"
          >
            <CheckCheck className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── NOTIFICATIONS LOG LIST ─── */}
      <div className="farm-card divide-y divide-[#E5E7E2] overflow-hidden">
        {filteredAlerts.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#777F79] flex flex-col items-center gap-2">
            <CheckCircle2 className="w-8 h-8 text-[#55836A]" />
            <span className="font-bold text-[#252B27] text-sm">Tidak Ada Alarm Aktif</span>
            <span className="text-xs text-[#68776A]">Semua parameter lingkungan dalam batas normal.</span>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const isCrit = alert.severity === "critical";
            const isWarn = alert.severity === "warning";

            return (
              <div 
                key={alert.id}
                className={`p-4 flex items-start justify-between gap-4 transition-colors ${
                  alert.isRead ? "bg-white" : "bg-[#F5F5F2]/40"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                    isCrit 
                      ? "bg-[#C65348]/10 text-[#C65348]" 
                      : isWarn 
                      ? "bg-[#D99A35]/15 text-[#D99A35]" 
                      : "bg-[#68776A]/10 text-[#68776A]"
                  }`}>
                    {isCrit ? (
                      <ShieldAlert className="w-4 h-4" />
                    ) : isWarn ? (
                      <AlertTriangle className="w-4 h-4" />
                    ) : (
                      <Info className="w-4 h-4" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#252B27]">{alert.title}</span>
                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold uppercase ${
                        isCrit 
                          ? "bg-[#C65348]/10 text-[#C65348]" 
                          : isWarn 
                          ? "bg-[#D99A35]/15 text-[#D99A35]" 
                          : "bg-[#68776A]/10 text-[#68776A]"
                      }`}>
                        {alert.severity}
                      </span>
                      {!alert.isRead && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D88B45]" />
                      )}
                    </div>
                    <p className="text-xs text-[#68776A] leading-relaxed max-w-2xl">{alert.description}</p>
                    <div className="text-[10px] text-[#777F79] font-mono">
                      Kategori: {alert.category.toUpperCase()} • Pukul: {alert.createdAt}
                      {alert.value && ` • Nilai Sensor: ${alert.value} (Ambang: ${alert.threshold})`}
                    </div>
                  </div>
                </div>

                <span className="text-[11px] text-[#777F79] font-mono shrink-0">
                  {alert.createdAt}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
