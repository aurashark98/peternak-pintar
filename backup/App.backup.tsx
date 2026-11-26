import { useState, useEffect, useCallback, useRef, type ReactNode } from "react";

// ─── Tipe Data Sensor & Aktuator ─────────────────────────────────────────────
type SensorData = {
  temperature: number;
  humidity: number;
  gas: number;
  distance: number;          // Jarak Pakan (cm)
  capacity_pct: number;      // Stok Pakan (%)
  water_distance: number;    // Jarak Air (cm)
  water_pct: number;         // Level Air Minum (%)
  fan_status: boolean;       // Relay 1 - Kipas
  pump_status: boolean;      // Relay 2 - Pompa Air
  feed_status: boolean;      // Servo Pakan
  mode: "auto" | "manual";
};

// ─── Ikon SVG ────────────────────────────────────────────────────────────────
function BellIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M18 9.8c0-3.4-2.1-5.8-6-5.8S6 6.4 6 9.8c0 6-2.5 6.2-2.5 7.7h17C20.5 16 18 15.8 18 9.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.5 20c.7.7 1.5 1 2.5 1s1.8-.3 2.5-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ThermometerIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none">
      <path d="M13 18.1V8a3 3 0 0 1 6 0v10.1a6 6 0 1 1-6 0Z" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 12v10" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="16" cy="23" r="2.8" fill="currentColor" />
    </svg>
  );
}

function DropIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none">
      <path d="M16 4S7.5 13.2 7.5 19.7a8.5 8.5 0 0 0 17 0C24.5 13.2 16 4 16 4Z" fill="currentColor" opacity=".2" />
      <path d="M16 4S7.5 13.2 7.5 19.7a8.5 8.5 0 0 0 17 0C24.5 13.2 16 4 16 4Z" stroke="currentColor" strokeWidth="2" />
      <path d="M11.5 20c2.8-2 5.7 2 9 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SackIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none">
      <path d="m11 6 2 4h6l2-4c-3 1-7 1-10 0Z" fill="currentColor" opacity=".45" />
      <path d="M13 10h6c5 5 7 12 4.5 15.5-2.3 3.2-12.7 3.2-15 0C6 22 8 15 13 10Z" fill="currentColor" opacity=".2" />
      <path d="M13 10h6c5 5 7 12 4.5 15.5-2.3 3.2-12.7 3.2-15 0C6 22 8 15 13 10Z" stroke="currentColor" strokeWidth="2" />
      <path d="M12 10h8M13 6c1.5.6 4.5.6 6 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 21c2.5-2 5.5 2 8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function FanIcon({ className = "", spinning = false }: { className?: string; spinning?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      style={{
        transition: "transform 0.3s ease",
        animation: spinning ? "spin 0.8s linear infinite" : "none",
        transformOrigin: "center",
      }}
    >
      <circle cx="12" cy="12" r="3" fill="currentColor" />
      <path d="M12 9c0-3.5 2-6 5-6s3 2.5 1.5 5.5-3.5 1.5-6.5.5Z" fill="currentColor" opacity="0.85" />
      <path d="M15 12c3.5 0 6 2 6 5s-2.5 3-5.5 1.5-1.5-3.5-.5-6.5Z" fill="currentColor" opacity="0.85" />
      <path d="M12 15c0 3.5-2 6-5 6s-3-2.5-1.5-5.5 3.5-1.5 6.5-.5Z" fill="currentColor" opacity="0.85" />
      <path d="M9 12c-3.5 0-6-2-6-5s2.5-3 5.5-1.5 1.5 3.5.5 6.5Z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function ChickenAvatar() {
  return (
    <div className="avatar-shell" aria-label="Maskot ayam">
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <path d="M25 10c-1-5 5-7 7-2 2-4 8-1 5 4" fill="#ef5a3c" />
        <path d="M12 34c-4-8 2-20 14-21 11-1 20 8 18 20-2 11-27 13-32 1Z" fill="#fff8dc" />
        <path d="M40 24c7 1 8 5 2 8" fill="#f7b53b" />
        <circle cx="29" cy="23" r="1.8" fill="#24362e" />
        <path d="m35 26 7 2-6 4" fill="#f7a928" />
        <path d="M17 35c2-5 8-7 12-4-1 7-7 10-12 4Z" fill="#f4d06b" />
        <path d="M20 42v5m12-5v5M17 47h6m6 0h6" stroke="#d99128" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function HomeIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

function StatusCard({
  className,
  icon,
  label,
  children,
}: {
  className: string;
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <article className={`status-card ${className}`}>
      <div className="card-top">
        <span className="card-icon">{icon}</span>
        <span className="status-dot" />
      </div>
      <p className="card-label">{label}</p>
      {children}
    </article>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  subtitle,
  icon,
  iconClass,
  disabled = false,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  subtitle: string;
  icon: ReactNode;
  iconClass: string;
  disabled?: boolean;
}) {
  return (
    <div className="control-row" style={{ opacity: disabled ? 0.6 : 1, transition: "opacity 0.2s" }}>
      <span className={`control-icon ${iconClass}`}>{icon}</span>
      <span className="control-copy">
        <strong>{label}</strong>
        <small>{subtitle}</small>
      </span>
      <button
        type="button"
        className={`toggle ${checked ? "is-on" : ""}`}
        onClick={onChange}
        disabled={disabled}
        role="switch"
        aria-checked={checked}
        aria-label={`${label}: ${checked ? "aktif" : "nonaktif"}`}
        style={{
          cursor: disabled ? "not-allowed" : "pointer",
          backgroundColor: checked ? "#43814b" : "#dce2dc",
        }}
      >
        <span />
      </button>
    </div>
  );
}

// ─── Komponen Utama App (100% Interaktif & Auto-Connect) ──────────────────────
export default function App() {
  const [espIp, setEspIp] = useState<string>(() => {
    const saved = localStorage.getItem("saved_esp_ip");
    if (!saved || saved !== "10.218.11.240") {
      localStorage.setItem("saved_esp_ip", "10.218.11.240");
      return "10.218.11.240";
    }
    return saved;
  });
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [editIpOpen, setEditIpOpen] = useState(false);
  const [customIpInput, setCustomIpInput] = useState(espIp);

  const [sensor, setSensor] = useState<SensorData>({
    temperature: 28.5,
    humidity: 65,
    gas: 120,
    distance: 6.5,
    capacity_pct: 78,
    water_distance: 5.0,
    water_pct: 82,
    fan_status: false,
    pump_status: false,
    feed_status: false,
    mode: "auto",
  });

  const activeIpRef = useRef(espIp);
  activeIpRef.current = espIp;

  // ─── Probe IP Silent Tanpa Error ───────────────────────────────────────────
  const probe = useCallback(async (ip: string, timeoutMs = 3500): Promise<SensorData | null> => {
    try {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), timeoutMs);
      const res = await fetch(`http://${ip}/data`, { signal: c.signal });
      clearTimeout(t);
      if (!res.ok) return null;
      const d = await res.json();
      if (typeof d.temperature !== "undefined" || typeof d.fan_status !== "undefined") {
        return {
          temperature: typeof d.temperature === "number" ? Math.round(d.temperature * 10) / 10 : 28.0,
          humidity: typeof d.humidity === "number" ? Math.round(d.humidity) : 60,
          gas: typeof d.gas === "number" ? Math.round(d.gas) : 0,
          distance: typeof d.distance === "number" ? Math.round(d.distance * 10) / 10 : 0,
          capacity_pct: typeof d.capacity_pct === "number" ? Math.round(d.capacity_pct) : 0,
          water_distance: typeof d.water_distance === "number" ? Math.round(d.water_distance * 10) / 10 : 0,
          water_pct: typeof d.water_pct === "number" ? Math.round(d.water_pct) : 0,
          fan_status: Boolean(d.fan_status),
          pump_status: Boolean(d.pump_status),
          feed_status: Boolean(d.feed_status),
          mode: d.mode === "manual" ? "manual" : "auto",
        };
      }
    } catch {
      // Silent catch
    }
    return null;
  }, []);

  // ─── Polling & Auto Connect Loop ───────────────────────────────────────────
  useEffect(() => {
    let unmounted = false;

    async function tick() {
      // 1. Coba IP yang sedang aktif
      if (activeIpRef.current) {
        const direct = await probe(activeIpRef.current, 3000);
        if (direct && !unmounted) {
          setSensor(direct);
          setIsConnected(true);
          return;
        }
      }

      // 2. Coba default IP ESP32 (10.218.11.240)
      const targetEsp = await probe("10.218.11.240", 3000);
      if (targetEsp && !unmounted) {
        setSensor(targetEsp);
        setEspIp("10.218.11.240");
        setCustomIpInput("10.218.11.240");
        localStorage.setItem("saved_esp_ip", "10.218.11.240");
        setIsConnected(true);
        return;
      }

      // 3. Coba default AP Mode (192.168.4.1)
      const ap = await probe("192.168.4.1", 800);
      if (ap && !unmounted) {
        setSensor(ap);
        setEspIp("192.168.4.1");
        setCustomIpInput("192.168.4.1");
        localStorage.setItem("saved_esp_ip", "192.168.4.1");
        setIsConnected(true);
        return;
      }

      if (!unmounted) setIsConnected(false);
    }

    tick();
    const interval = setInterval(tick, 1500);
    return () => {
      unmounted = true;
      clearInterval(interval);
    };
  }, [probe]);

  // ─── Kirim Perintah ke ESP32 dengan Optimistic UI Update ───────────────────
  const sendCmd = (endpoint: string) => {
    const ip = activeIpRef.current;
    if (ip) {
      const c = new AbortController();
      const t = setTimeout(() => c.abort(), 4000);
      fetch(`http://${ip}${endpoint}`, { signal: c.signal })
        .catch(() => {})
        .finally(() => clearTimeout(t));
    }
  };

  // 1. Toggle Mode: Langsung responsif di layar
  const handleToggleMode = () => {
    const nextMode = sensor.mode === "auto" ? "manual" : "auto";
    setSensor(prev => ({ ...prev, mode: nextMode }));
    sendCmd(`/mode?set=${nextMode}`);
  };

  // 2. Toggle Kipas (Relay 1 - GPIO 23): Langsung berputar di layar & otomatis pindah manual
  const handleToggleFan = () => {
    const nextFan = !sensor.fan_status;
    setSensor(prev => ({ ...prev, fan_status: nextFan, mode: "manual" }));
    sendCmd(`/fan?state=${nextFan ? "on" : "off"}`);
  };

  // 3. Toggle Pompa (Relay 2 - GPIO 22): Langsung aktif di layar & otomatis pindah manual
  const handleTogglePump = () => {
    const nextPump = !sensor.pump_status;
    setSensor(prev => ({ ...prev, pump_status: nextPump, mode: "manual" }));
    sendCmd(`/pump?state=${nextPump ? "on" : "off"}`);
  };

  // 4. Beri Pakan (Servo - GPIO 13): Langsung animasi
  const handleDispenseFeed = () => {
    setSensor(prev => ({ ...prev, feed_status: true }));
    sendCmd("/feed");
    setTimeout(() => {
      setSensor(prev => ({ ...prev, feed_status: false }));
    }, 2500);
  };

  // 5. Uji Kipas 2s
  const handleTestFan = () => {
    setSensor(prev => ({ ...prev, fan_status: true, mode: "manual" }));
    sendCmd("/fan?state=test");
    setTimeout(() => {
      setSensor(prev => ({ ...prev, fan_status: false }));
    }, 2000);
  };

  // 6. Uji Pompa 2s
  const handleTestPump = () => {
    setSensor(prev => ({ ...prev, pump_status: true, mode: "manual" }));
    sendCmd("/pump?state=test");
    setTimeout(() => {
      setSensor(prev => ({ ...prev, pump_status: false }));
    }, 2000);
  };

  // 7. Simpan IP Kustom jika user mengetik IP dari Thonny
  const handleApplyIp = () => {
    const clean = customIpInput.trim();
    if (clean) {
      setEspIp(clean);
      localStorage.setItem("saved_esp_ip", clean);
      setEditIpOpen(false);
      probe(clean, 1200).then(data => {
        if (data) {
          setSensor(data);
          setIsConnected(true);
        }
      });
    }
  };

  const isAuto = sensor.mode === "auto";
  const isFanOn = sensor.fan_status;
  const isPumpOn = sensor.pump_status;

  return (
    <main className="app-shell">
      <div className="farm-pattern" aria-hidden="true" />
      <div className="dashboard">

        {/* ─── Topbar & Header ───────────────────────────────────────────── */}
        <header className="topbar">
          <div>
            <p className="eyebrow">Smart Poultry Farm</p>
            <h1>Kandang Ayam IoT</h1>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="notification-button"
              aria-label="Lihat notifikasi"
              aria-expanded={noticeOpen}
              onClick={() => setNoticeOpen((v) => !v)}
              title="Notifikasi Status"
            >
              <BellIcon className="nav-icon" />
              {sensor.gas > 400 || sensor.temperature > 32 ? <span className="notification-dot" /> : null}
            </button>
            <ChickenAvatar />
          </div>

          {noticeOpen && (
            <div className="notice-card">
              <span className="notice-mark" style={{ background: isConnected ? "#43814b" : "#ef6548" }} />
              <div>
                <strong>{isConnected ? "Kandang Beroperasi Normal" : "Menghubungkan ke ESP32..."}</strong>
                <p>
                  Suhu: {sensor.temperature}°C · Gas: {sensor.gas} · Pakan: {sensor.capacity_pct}% · Air: {sensor.water_pct}%
                </p>
              </div>
            </div>
          )}
        </header>

        {/* ─── Status Koneksi Langsung (Bisa Klik untuk Ganti IP Jika Perlu) ── */}
        <section className="hero-copy">
          <div>
            <p>Otomatisasi Kandang</p>
            <h2>Ayam Sehat & Nyaman</h2>
          </div>

          <button
            type="button"
            onClick={() => setEditIpOpen(v => !v)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              borderRadius: 999,
              border: 0,
              fontWeight: 800,
              fontSize: 11,
              cursor: "pointer",
              background: isConnected ? "#e9f6e7" : "#fff3d6",
              color: isConnected ? "#2b6b34" : "#b37400",
            }}
            title="Klik jika ingin mengganti IP ESP32"
          >
            <i
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: isConnected ? "#38a169" : "#dd6b20",
                boxShadow: isConnected ? "0 0 0 3px rgba(56,161,105,0.25)" : "none",
                animation: isConnected ? "none" : "pulse 1s infinite",
              }}
            />
            {isConnected ? `✓ IP: ${espIp}` : `Hubungkan: ${espIp}`}
          </button>
        </section>

        {/* ─── Quick IP Editor (Muncul hanya jika tombol IP di atas diklik) ─── */}
        {editIpOpen && (
          <div style={{
            background: "#fff",
            padding: "10px 14px",
            borderRadius: 14,
            marginBottom: 14,
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            display: "flex",
            gap: 8,
            alignItems: "center"
          }}>
            <input
              type="text"
              value={customIpInput}
              onChange={e => setCustomIpInput(e.target.value)}
              placeholder="Ketik IP dari Thonny (cth: 10.181.16.xxx)"
              style={{
                flex: 1,
                padding: "6px 10px",
                borderRadius: 8,
                border: "1.5px solid #dce2dc",
                fontSize: 12,
                outline: "none"
              }}
            />
            <button
              type="button"
              onClick={handleApplyIp}
              style={{
                background: "#43814b",
                color: "#fff",
                border: 0,
                borderRadius: 8,
                padding: "6px 12px",
                fontWeight: 800,
                fontSize: 11,
                cursor: "pointer"
              }}
            >
              Terapkan
            </button>
          </div>
        )}

        {/* ─── Grid Status Sensor Real-Time ────────────────────────────────── */}
        <section className="status-grid" aria-label="Status kandang">
          
          {/* 1. Suhu Kandang (DHT11 - GPIO 4) */}
          <StatusCard className="temperature-card" icon={<ThermometerIcon />} label="Suhu Kandang">
            <div className="main-reading">
              {sensor.temperature}
              <span>°C</span>
            </div>
            <p className="sub-reading">
              Kelembapan <strong>{sensor.humidity}%</strong>
            </p>
            <div className="mini-scale">
              <span
                style={{
                  width: `${Math.min(100, Math.max(10, ((sensor.temperature - 20) / 20) * 100))}%`,
                  background: sensor.temperature > 32 ? "#ef5a3c" : "#6ebf73",
                }}
              />
            </div>
          </StatusCard>

          {/* 2. Stok Pakan Ayam (Ultrasonik 1 - Trig 5, Echo 18) */}
          <StatusCard className="feed-card" icon={<SackIcon />} label="Stok Pakan (Ultrasonik 1)">
            <div className="main-reading">
              {sensor.capacity_pct}
              <span>%</span>
            </div>
            <p className="sub-reading">
              Jarak: <strong>{sensor.distance} cm</strong>
            </p>
            <div className="progress-track">
              <span
                style={{
                  width: `${Math.min(100, Math.max(5, sensor.capacity_pct))}%`,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </StatusCard>

          {/* 3. Level Air Minum (Ultrasonik 2 - Trig 19, Echo 21) */}
          <StatusCard className="water-card" icon={<DropIcon />} label="Level Air (Ultrasonik 2)">
            <div className="main-reading">
              {sensor.water_pct}
              <span>%</span>
            </div>
            <p className="sub-reading">
              Jarak: <strong>{sensor.water_distance} cm</strong>
            </p>
            <div className="water-tank" aria-hidden="true">
              <span className="wave wave-one" />
              <span className="wave wave-two" />
            </div>
          </StatusCard>

          {/* 4. Kadar Gas Amonia (Sensor MQ - ADC GPIO 34) */}
          <article
            className="camera-card"
            style={{
              background: sensor.gas > 400 ? "linear-gradient(135deg, #c53030 0%, #e53e3e 100%)" : "linear-gradient(135deg, #319795 0%, #285e61 100%)",
              transition: "background 0.4s ease",
            }}
          >
            <div className="camera-copy">
              <p>Gas Amonia (MQ-34)</p>
              <span style={{ background: sensor.gas > 400 ? "#9b2c2c" : "#234e52" }}>
                <i /> {sensor.gas > 400 ? "WASPADA" : "NORMAL"}
              </span>
            </div>

            <div
              style={{
                height: 145,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 36, fontWeight: 900, color: "#fff" }}>
                {sensor.gas}
                <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.85 }}> RAW</span>
              </div>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 800, color: "rgba(255,255,255,0.9)" }}>
                {sensor.gas > 400 ? "⚠ Amonia Tinggi (Kipas Aktif)" : "✓ Udara Kandang Segar"}
              </p>
            </div>
          </article>
        </section>

        {/* ─── Panel Kendali Aktuator ──────────────────────────────────────── */}
        <section className="controls-section">
          <div className="section-heading">
            <div>
              <p>Panel Kendali Aktuator</p>
              <h2>Kipas, Pompa & Pakan</h2>
            </div>

            {/* Tombol Pemilih Mode Auto/Manual: LANGSUNG BISA DIKLIK KAPAN SAJA */}
            <button
              type="button"
              onClick={handleToggleMode}
              style={{
                padding: "6px 14px",
                borderRadius: 14,
                border: 0,
                cursor: "pointer",
                fontWeight: 900,
                fontSize: 11,
                letterSpacing: "0.02em",
                transition: "all 0.2s ease",
                background: isAuto ? "#e9f6e7" : "#fff0d7",
                color: isAuto ? "#2b6b34" : "#bf7730",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              {isAuto ? "🤖 MODE OTOMATIS" : "🖐 MODE MANUAL"}
            </button>
          </div>

          <div className="controls-card">
            {/* 1. Saklar Relay 1: Kipas Ekshaust (GPIO 23) */}
            <Toggle
              checked={isFanOn}
              onChange={handleToggleFan}
              label="Kipas Ekshaust (Relay 1 - D23)"
              subtitle={
                isAuto
                  ? "Mode Auto (Klik untuk menyalakan/matikan manual)"
                  : isFanOn
                  ? "Kipas sedang berputar kencang"
                  : "Kipas sedang mati"
              }
              icon={<FanIcon spinning={isFanOn} />}
              iconClass={isFanOn ? "blue-icon" : "orange-icon"}
              disabled={false}
            />

            <div className="divider" />

            {/* 2. Saklar Relay 2: Pompa Air Minum (GPIO 22) */}
            <Toggle
              checked={isPumpOn}
              onChange={handleTogglePump}
              label="Pompa Air Minum (Relay 2 - D22)"
              subtitle={
                isAuto
                  ? "Mode Auto (Klik untuk menyalakan/matikan manual)"
                  : isPumpOn
                  ? "Pompa sedang mengisi air"
                  : "Pompa sedang mati"
              }
              icon={<DropIcon />}
              iconClass={isPumpOn ? "blue-icon" : "orange-icon"}
              disabled={false}
            />

            <div className="divider" />

            {/* 3. Tombol Servo Pakan (GPIO 13) */}
            <div className="control-row">
              <span className="control-icon orange-icon">
                <SackIcon />
              </span>
              <span className="control-copy">
                <strong>Dispenser Pakan (Servo D13)</strong>
                <small>{sensor.feed_status ? "Sedang membuka katup pakan..." : "Buka katup pakan ayam selama 2.5 detik"}</small>
              </span>
              <button
                type="button"
                onClick={handleDispenseFeed}
                style={{
                  fontSize: 11,
                  fontWeight: 900,
                  color: "#fff",
                  background: sensor.feed_status ? "#43814b" : "#d88728",
                  border: 0,
                  padding: "8px 14px",
                  borderRadius: 12,
                  cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(216, 135, 40, 0.3)",
                  transition: "all 0.2s ease"
                }}
              >
                {sensor.feed_status ? "✓ Diberikan" : "🌾 Beri Pakan"}
              </button>
            </div>
          </div>

          {/* Tombol Uji Cepat Kipas & Pompa 2 Detik */}
          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
            <button
              type="button"
              onClick={handleTestFan}
              style={{
                flex: 1,
                padding: "10px 12px",
                borderRadius: 14,
                border: 0,
                background: "#f4bc55",
                color: "#462e0c",
                fontWeight: 900,
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              🧪 Uji Kipas (2s)
            </button>

            <button
              type="button"
              onClick={handleTestPump}
              style={{
                flex: 1,
                padding: "10px 12px",
                borderRadius: 14,
                border: 0,
                background: "#78b9ed",
                color: "#1a4971",
                fontWeight: 900,
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              🧪 Uji Pompa (2s)
            </button>
          </div>
        </section>

        {/* ─── Navigasi Bawah ─────────────────────────────────────────────── */}
        <nav className="bottom-nav" aria-label="Navigasi utama">
          {[
            { id: "home", label: "Beranda", icon: HomeIcon },
          ].map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              className="active"
              aria-current="page"
            >
              <span className="nav-icon-wrap">
                <Icon className="nav-icon" />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </main>
  );
}
