import React, { useState, useEffect, useCallback, useRef } from "react";
import { 
  SensorData, 
  NavMenu, 
  HistoricalReading, 
  AlertItem, 
  DeviceActionLog,
  FarmThresholdSettings
} from "./types";
import { 
  getSavedEspIp, 
  setSavedEspIp, 
  fetchEspData, 
  sendEspCommand, 
  evaluateAlerts,
  getSavedSettings,
  setSavedSettings
} from "./services/iotService";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { AboutFarmPage } from "./pages/AboutFarmPage";
import { FarmManagementPage } from "./pages/FarmManagementPage";
import { SmartTechnologyPage } from "./pages/SmartTechnologyPage";
import { MonitoringPage } from "./pages/MonitoringPage";
import { AiIntelligencePage } from "./pages/AiIntelligencePage";
import { ReportsPage } from "./pages/ReportsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AiFloatingDrawer } from "./components/AiFloatingDrawer";

export default function App() {
  const [currentMenu, setCurrentMenu] = useState<NavMenu>("home");
  const [espIp, setEspIp] = useState<string>(getSavedEspIp);
  const [settings, setSettings] = useState<FarmThresholdSettings>(getSavedSettings);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  // Live Telemetry Cache
  const [sensor, setSensor] = useState<SensorData>({
    temperature: 25.0,
    humidity: 50.0,
    gas: 385,
    distance: 10.0,
    capacity_pct: 65,
    water_distance: 8.0,
    water_pct: 70,
    fan_status: false,
    pump_status: true,
    feed_status: false,
    mode: "auto",
  });

  // Historical Telemetry Readings Buffer (max 50 points)
  const [history, setHistory] = useState<HistoricalReading[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [commandLogs, setCommandLogs] = useState<DeviceActionLog[]>([]);

  const activeIpRef = useRef(espIp);
  activeIpRef.current = espIp;

  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  const isPollingRef = useRef(false);

  // ─── Polling Loop ke ESP32 REST API ──────────────────────────────────────
  const pollTelemetry = useCallback(async () => {
    if (isPollingRef.current) return;
    const ip = activeIpRef.current;
    if (!ip) return;

    isPollingRef.current = true;
    try {
      const liveData = await fetchEspData(ip, 5000);

      if (liveData) {
        setSensor(liveData);
        setIsConnected(true);

        const now = new Date();
        const timeFormatted = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

        setHistory((prev) => {
          const next = [
            ...prev,
            {
              timestamp: now.toISOString(),
              timeFormatted,
              temperature: liveData.temperature,
              humidity: liveData.humidity,
              gas: liveData.gas,
              feed_capacity: liveData.capacity_pct,
              water_level: liveData.water_pct,
            },
          ];
          return next.slice(-50);
        });

        // Evaluate Environmental Threshold Alerts
        setAlerts(evaluateAlerts(liveData, settingsRef.current));

        // Auto-Trigger Failsafe: Jika pakan kosong (> 4.9 cm) namun servo belum membuka
        if (liveData.distance > 4.9 && !liveData.feed_status && liveData.mode === "auto") {
          sendEspCommand(ip, "feed").catch(() => {});
        }
      } else {
        setIsConnected(false);
      }
    } finally {
      isPollingRef.current = false;
    }
  }, []);

  useEffect(() => {
    let active = true;
    const runLoop = async () => {
      while (active) {
        await pollTelemetry();
        if (!active) break;
        // Polling ultra real-time 0.2 detik (200ms) sesuai instruksi
        await new Promise((r) => setTimeout(r, 200));
      }
    };
    runLoop();
    return () => {
      active = false;
    };
  }, [pollTelemetry]);

  // ─── Handler Perintah Aktuator ───────────────────────────────────────────
  const handleSendCommand = async (
    endpoint: string,
    device: "fan" | "pump" | "feed" | "mode",
    action: string
  ): Promise<boolean> => {
    const ip = activeIpRef.current;
    const nowTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

    const logEntry: DeviceActionLog = {
      id: "cmd_" + Date.now(),
      device,
      action,
      status: "pending",
      timestamp: nowTime,
    };

    setCommandLogs((prev) => [logEntry, ...prev.slice(0, 49)]);

    const res = await sendEspCommand(ip, endpoint);

    setCommandLogs((prev) =>
      prev.map((item) =>
        item.id === logEntry.id
          ? { ...item, status: res.success ? "success" : "failed", detail: res.error }
          : item
      )
    );

    // Refresh telemetry immediately after sending command
    setTimeout(pollTelemetry, 350);
    return res.success;
  };

  const handleUpdateIp = (newIp: string) => {
    const clean = newIp.trim();
    setEspIp(clean);
    setSavedEspIp(clean);
    setTimeout(pollTelemetry, 100);
  };

  const handleSaveSettings = (newSettings: FarmThresholdSettings) => {
    setSettings(newSettings);
    setSavedSettings(newSettings);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F5F5F2] flex flex-col font-sans selection:bg-[#34443B] selection:text-white">
      {/* Top Navigation */}
      <Navbar
        currentMenu={currentMenu}
        onSelectMenu={(menu) => {
          setCurrentMenu(menu);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        isConnected={isConnected}
        espIp={espIp}
        onUpdateIp={handleUpdateIp}
        sensor={sensor}
      />

      {/* Main Content Area with Smooth Page Transition */}
      <main className="flex-1">
        <div key={currentMenu} className="animate-page-enter w-full">
          {currentMenu === "home" && (
            <HomePage
              sensor={sensor}
              isConnected={isConnected}
              onNavigate={(menu) => {
                setCurrentMenu(menu);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              espIp={espIp}
            />
          )}

          {currentMenu === "about" && (
            <AboutFarmPage
              onNavigate={(menu) => {
                setCurrentMenu(menu);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          )}

          {currentMenu === "management" && (
            <FarmManagementPage
              onNavigate={(menu) => {
                setCurrentMenu(menu);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          )}

          {currentMenu === "technology" && (
            <SmartTechnologyPage
              onNavigate={(menu) => {
                setCurrentMenu(menu);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              espIp={espIp}
            />
          )}

          {currentMenu === "monitoring" && (
            <MonitoringPage
              sensor={sensor}
              history={history}
              isConnected={isConnected}
              espIp={espIp}
              onUpdateIp={handleUpdateIp}
              onSendCommand={handleSendCommand}
              commandLogs={commandLogs}
            />
          )}

          {currentMenu === "ai" && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <AiIntelligencePage
                sensor={sensor}
                history={history}
                onSendCommand={handleSendCommand}
                espIp={espIp}
              />
            </div>
          )}

          {currentMenu === "reports" && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <ReportsPage
                sensor={sensor}
                history={history}
                alerts={alerts}
                settings={settings}
              />
            </div>
          )}

          {currentMenu === "settings" && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <SettingsPage
                espIp={espIp}
                settings={settings}
                onUpdateIp={handleUpdateIp}
                onUpdateSettings={handleSaveSettings}
                isConnected={isConnected}
              />
            </div>
          )}
        </div>
      </main>

      {/* Agribusiness Corporate Footer */}
      <Footer
        onSelectMenu={(menu) => {
          setCurrentMenu(menu);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        espIp={espIp}
        isConnected={isConnected}
      />

      {/* Floating Autonomous AI Drawer (Always Accessible Across All Pages) */}
      <AiFloatingDrawer
        sensor={sensor}
        isConnected={isConnected}
        espIp={espIp}
        onSendCommand={handleSendCommand}
      />
    </div>
  );
}
