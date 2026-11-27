import { SensorData, AlertItem, FarmThresholdSettings } from "../types";

export const ESP_STORAGE_KEY = "saved_esp_ip";
export const SETTINGS_STORAGE_KEY = "farm_threshold_settings";
export const DEFAULT_ESP_IP = "10.218.11.186";
export const KNOWN_ESP_IPS = ["10.218.11.186", "10.218.11.240", "10.134.243.190"];

export const DEFAULT_SETTINGS: FarmThresholdSettings = {
  tempMax: 32.0,
  tempMin: 22.0,
  gasMax: 400,
  waterMin: 20,
  feedMin: 20,
  flockAgeDays: 24,
  flockPopulation: 2500,
  flockBreed: "Broiler Cobb 500",
  coopId: "Kandang Komersial #01"
};

// Konversi RAW ADC Sensor Gas MQ (0-4095) ke Estimasi Konsentrasi Amonia (PPM)
// Patokan Standar Kesehatan Kandang:
// • < 20 PPM: Ideal & Aman
// • 20 - 25 PPM: Waspada Iritasi Saluran Pernapasan & Mata
// • 25 - 40 PPM: Terganggu (Penurunan Daya Tahan Tubuh & Reproduksi)
// • >= 40 PPM: Bahaya / Kritis (Pertumbuhan Anjlok 15-20%, Risiko Kematian Naik)
export const calculateAmoniaPpm = (rawAdc: number): number => {
  if (!rawAdc || rawAdc <= 0) return 0;
  // Kurva regresi logaritmik sensor MQ untuk amonia
  // Ambang batas 400 RAW setara ~20 PPM
  const ppm = Math.round((rawAdc / 20) * 10) / 10;
  return Math.max(0, ppm);
};

export const getAmoniaStatus = (ppm: number): { label: string; level: 'ideal' | 'waspada' | 'terganggu' | 'bahaya'; color: string; badgeBg: string; desc: string } => {
  if (ppm < 20) {
    return {
      label: 'IDEAL & AMAN',
      level: 'ideal',
      color: '#55836A',
      badgeBg: 'bg-[#55836A]/10 text-[#55836A]',
      desc: 'Batas aman ideal untuk menjaga kenyamanan dan performa ayam.',
    };
  } else if (ppm <= 25) {
    return {
      label: 'WASPADA IRITASI',
      level: 'waspada',
      color: '#D97706',
      badgeBg: 'bg-[#D97706]/15 text-[#D97706]',
      desc: 'Mulai memicu iritasi mata (konjungtivitis) & gangguan saluran pernapasan ringan.',
    };
  } else if (ppm <= 40) {
    return {
      label: 'TERGANGGU',
      level: 'terganggu',
      color: '#EA580C',
      badgeBg: 'bg-[#EA580C]/15 text-[#EA580C]',
      desc: 'Kesehatan umum terganggu, penurunan daya tahan tubuh & performa reproduksi.',
    };
  } else {
    return {
      label: 'BAHAYA KRITIS',
      level: 'bahaya',
      color: '#C65348',
      badgeBg: 'bg-[#C65348]/15 text-[#C65348]',
      desc: 'Pertumbuhan broiler turun 15–20% dan risiko kematian meningkat tajam.',
    };
  }
};

export function getSavedEspIp(): string {
  try {
    const saved = localStorage.getItem(ESP_STORAGE_KEY);
    return saved && saved.trim() ? saved.trim() : DEFAULT_ESP_IP;
  } catch {
    return DEFAULT_ESP_IP;
  }
}

export function setSavedEspIp(ip: string): void {
  try {
    localStorage.setItem(ESP_STORAGE_KEY, ip.trim());
  } catch {}
}

export function getSavedSettings(): FarmThresholdSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_SETTINGS;
}

export function setSavedSettings(settings: FarmThresholdSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {}
}

export async function fetchEspData(ip: string, timeoutMs = 800): Promise<SensorData | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(`http://${ip}/data`, { signal: controller.signal });
    clearTimeout(timeout);
    
    if (!res.ok) return null;
    const d = await res.json();
    
    if (typeof d.temperature !== "undefined" || typeof d.fan_status !== "undefined") {
      const dist = typeof d.distance === "number" ? Math.round(d.distance * 10) / 10 : 5.0;
      let capPct = 0;
      if (dist <= 4.7) {
        capPct = 100;
      } else if (dist >= 4.9) {
        capPct = 0;
      } else {
        capPct = Math.round(((4.9 - dist) / (4.9 - 4.7)) * 100);
      }

      const waterDist = typeof d.water_distance === "number" ? Math.round(d.water_distance * 10) / 10 : 5.0;
      let waterPct = 0;
      if (waterDist <= 4.9) {
        waterPct = 100;
      } else if (waterDist >= 5.1) {
        waterPct = 0;
      } else {
        waterPct = Math.round(((5.1 - waterDist) / (5.1 - 4.9)) * 100);
      }

      return {
        temperature: typeof d.temperature === "number" ? Math.round(d.temperature * 10) / 10 : 25.0,
        humidity: typeof d.humidity === "number" ? Math.round(d.humidity) : 50,
        gas: typeof d.gas === "number" ? Math.round(d.gas) : 380,
        distance: dist,
        capacity_pct: capPct,
        water_distance: waterDist,
        water_pct: waterPct,
        fan_status: Boolean(d.fan_status),
        pump_status: Boolean(d.pump_status),
        feed_status: Boolean(d.feed_status),
        mode: d.mode === "manual" ? "manual" : "auto",
      };
    }
  } catch {
    // Silent failover
  }
  return null;
}

export async function sendEspCommand(
  ip: string,
  endpoint: string,
  timeoutMs = 4000
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(`http://${ip}${endpoint}`, { signal: controller.signal });
    clearTimeout(timer);
    
    if (res.ok) {
      const json = await res.json().catch(() => ({}));
      return { success: true, data: json };
    }
    return { success: false, error: `HTTP ${res.status}` };
  } catch (err: any) {
    return { success: false, error: err?.message || "Network Timeout" };
  }
}

export function evaluateAlerts(sensor: SensorData, settings = DEFAULT_SETTINGS): AlertItem[] {
  const alerts: AlertItem[] = [];
  const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  if (sensor.gas > settings.gasMax) {
    alerts.push({
      id: "gas_high_" + Date.now(),
      category: "gas",
      severity: sensor.gas > settings.gasMax * 1.5 ? "critical" : "warning",
      title: "Emisi Gas Amonia Tinggi",
      description: `Kadar gas amonia ${sensor.gas} RAW melampaui batas toleransi ${settings.gasMax} RAW. Exhaust fan otomatis dipicu.`,
      value: sensor.gas,
      threshold: settings.gasMax,
      isRead: false,
      createdAt: now,
    });
  }

  if (sensor.temperature > settings.tempMax) {
    alerts.push({
      id: "temp_high_" + Date.now(),
      category: "temperature",
      severity: sensor.temperature > settings.tempMax + 2 ? "critical" : "warning",
      title: "Suhu Kandang Melebihi Ambang Maksimal",
      description: `Suhu terdeteksi ${sensor.temperature}°C (Batas target: ${settings.tempMax}°C). Periksa sirkulasi udara kandang.`,
      value: sensor.temperature,
      threshold: settings.tempMax,
      isRead: false,
      createdAt: now,
    });
  }

  if (sensor.water_pct < settings.waterMin) {
    alerts.push({
      id: "water_low_" + Date.now(),
      category: "water",
      severity: sensor.water_pct < 10 ? "critical" : "warning",
      title: "Kapasitas Tandon Air Minum Menipis",
      description: `Level cadangan air tersisa ${sensor.water_pct}% (Batas minimal ${settings.waterMin}%). Pompa otomatis diaktifkan.`,
      value: sensor.water_pct,
      threshold: settings.waterMin,
      isRead: false,
      createdAt: now,
    });
  }

  if (sensor.capacity_pct < settings.feedMin) {
    alerts.push({
      id: "feed_low_" + Date.now(),
      category: "feed",
      severity: "warning",
      title: "Kapasitas Silo Pakan Menipis",
      description: `Persediaan pakan tersisa ${sensor.capacity_pct}%. Jadwalkan pengisian pakan ke dalam corong silo.`,
      value: sensor.capacity_pct,
      threshold: settings.feedMin,
      isRead: false,
      createdAt: now,
    });
  }

  return alerts;
}
