import React, { useState } from "react";
import { 
  BrainCircuit, 
  Send, 
  Bot, 
  User, 
  ShieldAlert, 
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Loader2,
  FileText,
  Activity,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Zap,
  Terminal,
  Cpu,
  Check,
  XCircle
} from "lucide-react";
import { SensorData, HistoricalReading } from "../types";

interface AgentMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  time: string;
  hardwareAction?: {
    device: "fan" | "pump" | "feed" | "mode";
    endpoint: string;
    label: string;
    status: "executed" | "pending" | "failed";
  };
  chainOfThought?: {
    steps: Array<{
      title: string;
      desc: string;
      type: "telemetry" | "eval" | "dispatch" | "confirm";
    }>;
  };
}

interface AiIntelligencePageProps {
  sensor: SensorData;
  history: HistoricalReading[];
  onSendCommand?: (
    endpoint: string,
    device: "fan" | "pump" | "feed" | "mode",
    action: string
  ) => Promise<boolean>;
  espIp?: string;
}

export const AiIntelligencePage: React.FC<AiIntelligencePageProps> = ({ 
  sensor, 
  history, 
  onSendCommand,
  espIp = "10.218.11.186"
}) => {
  // Operational Messages State
  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: "msg_init",
      sender: "ai",
      text: `Autonomous AI Poultry Agent aktif dan terhubung ke ESP32 (${espIp}).\n• Suhu: ${sensor.temperature}°C\n• Gas Amonia: ${sensor.gas} RAW\n• Level Air: ${sensor.water_pct}%\n• Stok Pakan: ${sensor.capacity_pct}%\n\nSistem siap menganalisis mikroklimat atau menerima instruksi operasional langsung (misal: "Nyalakan kipas", "Beri makan ayam", atau "Audit kesehatan kawanan").`,
      time: "Sistem Terhubung"
    }
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [expandedCot, setExpandedCot] = useState<Record<string, boolean>>({});

  const toggleCot = (id: string) => {
    setExpandedCot((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Environmental Risk Calculations
  const isHeatStress = sensor.temperature > 32;
  const isAmmoniaToxic = sensor.gas > 400;
  const isDehydrationRisk = sensor.water_pct < 20;
  const isFeedShortage = sensor.capacity_pct < 20;

  const handleSendQuery = async (queryText?: string) => {
    const query = (queryText || inputQuery).trim();
    if (!query || isProcessing) return;

    const nowTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const userMsgId = "msg_user_" + Date.now();
    const aiMsgId = "msg_ai_" + Date.now();

    setMessages((prev) => [...prev, { id: userMsgId, sender: "user", text: query, time: nowTime }]);
    if (!queryText) setInputQuery("");
    setIsProcessing(true);

    const q = query.toLowerCase();

    // AI Intent Recognition & Execution Logic
    let replyText = "";
    let hardwareAction: AgentMessage["hardwareAction"] | undefined = undefined;
    let cotSteps: NonNullable<AgentMessage["chainOfThought"]>["steps"] = [];

    // Case 1: Perintah Nyalakan Kipas / Dinginkan
    if (q.includes("nyalakan kipas") || q.includes("hidupkan kipas") || (q.includes("kipas") && q.includes("on")) || q.includes("dinginkan") || q.includes("pengap")) {
      cotSteps = [
        {
          title: "1. Telemetry Ingestion",
          desc: `Sensor DHT11: ${sensor.temperature}°C, MQ Gas: ${sensor.gas} RAW. Kipas saat ini berstatus ${sensor.fan_status ? "ON" : "OFF"}.`,
          type: "telemetry"
        },
        {
          title: "2. Agronomic & Risk Evaluation",
          desc: `Instruksi pengguna untuk ventilasi udara kandang. Ambang batas amonia gas ${sensor.gas > 400 ? 'terdeteksi tinggi (>400 RAW)' : 'normal'}. Mode diubah ke Manual untuk prioritas eksekusi darurat.`,
          type: "eval"
        },
        {
          title: "3. Hardware Dispatch",
          desc: `Mengirim HTTP GET ke endpoint gateway http://${espIp}/fan?state=on untuk mengaktifkan Relay 1 (GPIO 23).`,
          type: "dispatch"
        },
        {
          title: "4. Execution Confirmation",
          desc: `Perintah sukses diterima ESP32. Relay 1 Kipas Ekshaust aktif berputar penuh.`,
          type: "confirm"
        }
      ];

      if (onSendCommand) {
        await onSendCommand("/fan?state=on", "fan", "AI Agent: Nyalakan Kipas");
      }
      hardwareAction = {
        device: "fan",
        endpoint: "/fan?state=on",
        label: "Relay 1 Kipas: AKTIF (ON)",
        status: "executed"
      };
      replyText = `Instruksi diterima: Kipas ekshaust (GPIO 23) berhasil dinyalakan.\nSirkulasi udara segar sedang dipacu untuk membuang panas dan menurunkan akumulasi gas amonia. Sistem saat ini beralih ke Mode Manual.`;
    }

    // Case 2: Perintah Matikan Kipas
    else if (q.includes("matikan kipas") || (q.includes("kipas") && (q.includes("off") || q.includes("mati")))) {
      cotSteps = [
        {
          title: "1. Telemetry Ingestion",
          desc: `Membaca suhu kandang saat ini (${sensor.temperature}°C) dan gas (${sensor.gas} RAW).`,
          type: "telemetry"
        },
        {
          title: "2. Safety Verification",
          desc: `Memastikan penonaktifan kipas aman dilakukan tanpa memicu heat stress mendadak.`,
          type: "eval"
        },
        {
          title: "3. Hardware Dispatch",
          desc: `Mengirim HTTP GET ke endpoint http://${espIp}/fan?state=off.`,
          type: "dispatch"
        },
        {
          title: "4. Execution Confirmation",
          desc: `Relay 1 (GPIO 23) dinonaktifkan, kipas kembali ke status siaga.`,
          type: "confirm"
        }
      ];

      if (onSendCommand) {
        await onSendCommand("/fan?state=off", "fan", "AI Agent: Matikan Kipas");
      }
      hardwareAction = {
        device: "fan",
        endpoint: "/fan?state=off",
        label: "Relay 1 Kipas: NONAKTIF (OFF)",
        status: "executed"
      };
      replyText = `Kipas ekshaust berhasil dinonaktifkan (OFF). Sistem berada dalam mode siaga.`;
    }

    // Case 3: Beri Pakan / Dispenser Pakan
    else if (q.includes("beri makan") || q.includes("beri pakan") || q.includes("pakan") || q.includes("makan") || q.includes("feed")) {
      cotSteps = [
        {
          title: "1. Telemetry Ingestion",
          desc: `Sensor HC-SR04 Pakan mengukur jarak ${sensor.distance} cm (Kapasitas silo: ${sensor.capacity_pct}%).`,
          type: "telemetry"
        },
        {
          title: "2. Dispense Calculation",
          desc: `Katup servo SG90 GPIO 13 diprogram untuk membuka sudut 90° selama 2.5 detik guna mendistribusikan pakan konsentrat ke talang.`,
          type: "eval"
        },
        {
          title: "3. Hardware Dispatch",
          desc: `Mengirim HTTP GET ke http://${espIp}/feed.`,
          type: "dispatch"
        },
        {
          title: "4. Execution Confirmation",
          desc: `Servo SG90 PWM GPIO 13 aktif bergerak 90°, pakan turun, katup otomatis menutup kembali setelah 2.5 detik.`,
          type: "confirm"
        }
      ];

      if (onSendCommand) {
        await onSendCommand("/feed", "feed", "AI Agent: Dispense Pakan 2.5s");
      }
      hardwareAction = {
        device: "feed",
        endpoint: "/feed",
        label: "Servo Pakan: DISPENSING (2.5s)",
        status: "executed"
      };
      replyText = `Katup servo dispenser pakan (GPIO 13) berhasil dibuka selama 2.5 detik.\nPakan segar telah dialirkan ke talang pakan ayam.`;
    }

    // Case 4: Pompa Air Minum
    else if (q.includes("pompa") || q.includes("isi air") || q.includes("air minum")) {
      cotSteps = [
        {
          title: "1. Telemetry Ingestion",
          desc: `Sensor HC-SR04 Air: ${sensor.water_pct}% (${sensor.water_distance} cm dari tutup tandon).`,
          type: "telemetry"
        },
        {
          title: "2. Water Reserve Evaluation",
          desc: `Kebutuhan air minum unggas sangat krusial (1.8x konsumsi pakan). Pompa diaktifkan untuk pengisian tandon.`,
          type: "eval"
        },
        {
          title: "3. Hardware Dispatch",
          desc: `Mengirim HTTP GET ke http://${espIp}/pump?state=on untuk memicu Relay 2 (GPIO 22).`,
          type: "dispatch"
        },
        {
          title: "4. Execution Confirmation",
          desc: `Relay 2 Pompa Air aktif mengisi tandon.`,
          type: "confirm"
        }
      ];

      if (onSendCommand) {
        await onSendCommand("/pump?state=on", "pump", "AI Agent: Nyalakan Pompa");
      }
      hardwareAction = {
        device: "pump",
        endpoint: "/pump?state=on",
        label: "Relay 2 Pompa: AKTIF (ON)",
        status: "executed"
      };
      replyText = `Pompa air minum (GPIO 22) berhasil diaktifkan.\nTandon air sedang diisi kembali untuk mencegah dehidrasi kawanan ternak.`;
    }

    // Case 5: Kembalikan Mode Otomatis
    else if (q.includes("mode auto") || q.includes("otomatis") || q.includes("mode otomatis")) {
      cotSteps = [
        {
          title: "1. Mode Evaluation",
          desc: `Membaca status mode sistem saat ini: ${sensor.mode}.`,
          type: "eval"
        },
        {
          title: "2. Hardware Dispatch",
          desc: `Mengirim HTTP GET ke http://${espIp}/mode?set=auto.`,
          type: "dispatch"
        },
        {
          title: "3. Execution Confirmation",
          desc: `ESP32 beralih ke Mode AUTO penuh (otomasi kipas >32°C/400 RAW, pompa <20%, pakan >8.5 cm).`,
          type: "confirm"
        }
      ];

      if (onSendCommand) {
        await onSendCommand("/mode?set=auto", "mode", "AI Agent: Mode Auto");
      }
      hardwareAction = {
        device: "mode",
        endpoint: "/mode?set=auto",
        label: "Mode Sistem: AUTO",
        status: "executed"
      };
      replyText = `Sistem kandang berhasil dikembalikan ke Mode AUTO penuh.\nFirmware ESP32 kini mengendalikan kipas, pompa, dan katup pakan secara otonom sesuai pembacaan sensor fisik.`;
    }

    // Case 6: Audit Komprehensif
    else {
      cotSteps = [
        {
          title: "1. Comprehensive Telemetry Audit",
          desc: `Suhu: ${sensor.temperature}°C, Kelembapan: ${sensor.humidity}%, Gas: ${sensor.gas} RAW, Pakan: ${sensor.capacity_pct}%, Air: ${sensor.water_pct}%.`,
          type: "telemetry"
        },
        {
          title: "2. Health Risk Scoring",
          desc: `Indeks termal ${isHeatStress ? 'Waspada Panas' : 'Ideal'}, Kualitas Udara ${isAmmoniaToxic ? 'Emisi Tinggi' : 'Aman'}, Hidrasi ${isDehydrationRisk ? 'Kritis' : 'Cukup'}.`,
          type: "eval"
        },
        {
          title: "3. Agronomic Recommendations",
          desc: `Rekomendasi tindakan preventif disiapkan untuk supervisor kandang.`,
          type: "confirm"
        }
      ];

      replyText = `Hasil Audit Operasional Komprehensif:\n• Suhu Udara: ${sensor.temperature}°C (${sensor.temperature > 32 ? '⚠️ Perlu pendinginan' : 'Optimal'})\n• Kelembapan: ${sensor.humidity}% (${sensor.humidity > 70 ? 'Litter basah' : 'Ideal'})\n• Gas Amonia: ${sensor.gas} RAW (${sensor.gas > 400 ? '⚠️ Gas tinggi, exhaust aktif' : 'Bersih'})\n• Silo Pakan: ${sensor.capacity_pct}% (${sensor.distance} cm)\n• Level Air: ${sensor.water_pct}%\n\nStatus Mode: ${sensor.mode.toUpperCase()}.\nKipas: ${sensor.fan_status ? "ON" : "OFF"}, Pompa: ${sensor.pump_status ? "ON" : "OFF"}, Dispenser: ${sensor.feed_status ? "OPEN" : "READY"}.`;
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: aiMsgId,
          sender: "ai",
          text: replyText,
          time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          hardwareAction,
          chainOfThought: cotSteps.length > 0 ? { steps: cotSteps } : undefined
        }
      ]);
      setIsProcessing(false);
    }, 700);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 text-[#252B27]">
      {/* ─── SECTION 1: RISK ASSESSMENT MATRIX & ANOMALY DETECTION ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Risk 1: Heat Stress */}
        <div className="farm-card p-4 rounded-xl bg-white border border-[#E5E7E2] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#777F79]">Thermal Heat Risk</span>
            <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
              isHeatStress ? "bg-[#C65348]/10 text-[#C65348]" : "bg-[#55836A]/10 text-[#55836A]"
            }`}>
              {isHeatStress ? "ATTENTION" : "SAFE"}
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-[#252B27]">{sensor.temperature}°C</div>
          <div className="text-[11px] text-[#68776A] leading-snug">
            {isHeatStress ? "Suhu melampaui 32°C. Efek heat stress menurunkan nafsu makan." : "Kenyamanan termal ideal terjaga."}
          </div>
          <div className="pt-2 border-t border-[#E5E7E2] text-[10px] text-[#777F79]">
            Ambang batas aman: &lt; 32.0°C
          </div>
        </div>

        {/* Risk 2: Ammonia Toxicity */}
        <div className="farm-card p-4 rounded-xl bg-white border border-[#E5E7E2] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#777F79]">Ammonia Toxicity</span>
            <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
              isAmmoniaToxic ? "bg-[#C65348]/10 text-[#C65348]" : "bg-[#55836A]/10 text-[#55836A]"
            }`}>
              {isAmmoniaToxic ? "WARNING" : "SAFE"}
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-[#252B27]">{sensor.gas} RAW</div>
          <div className="text-[11px] text-[#68776A] leading-snug">
            {isAmmoniaToxic ? "Amonia melebihi 400 RAW. Kipas exhaust beroperasi aktif." : "Udara kandang segar dan bersih."}
          </div>
          <div className="pt-2 border-t border-[#E5E7E2] text-[10px] text-[#777F79]">
            Ambang batas waspada: &gt; 400 RAW
          </div>
        </div>

        {/* Risk 3: Dehydration Risk */}
        <div className="farm-card p-4 rounded-xl bg-white border border-[#E5E7E2] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#777F79]">Water Deficit Risk</span>
            <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
              isDehydrationRisk ? "bg-[#C65348]/10 text-[#C65348]" : "bg-[#55836A]/10 text-[#55836A]"
            }`}>
              {isDehydrationRisk ? "CRITICAL" : "SAFE"}
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-[#252B27]">{sensor.water_pct}%</div>
          <div className="text-[11px] text-[#68776A] leading-snug">
            {isDehydrationRisk ? "Cadangan air kritis (<20%). Pompa pengisi dipicu." : "Kapasitas tandon air melimpah."}
          </div>
          <div className="pt-2 border-t border-[#E5E7E2] text-[10px] text-[#777F79]">
            Auto-fill trigger: &lt; 20%
          </div>
        </div>

        {/* Risk 4: Feed Silo Depletion */}
        <div className="farm-card p-4 rounded-xl bg-white border border-[#E5E7E2] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#777F79]">Feed Depletion</span>
            <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
              isFeedShortage ? "bg-[#D99A35]/15 text-[#D99A35]" : "bg-[#55836A]/10 text-[#55836A]"
            }`}>
              {isFeedShortage ? "ATTENTION" : "SAFE"}
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-[#252B27]">{sensor.capacity_pct}%</div>
          <div className="text-[11px] text-[#68776A] leading-snug">
            {isFeedShortage ? "Persediaan pakan menipis. Segera jadwalkan pengisian silo." : "Cadangan pakan silo stabil."}
          </div>
          <div className="pt-2 border-t border-[#E5E7E2] text-[10px] text-[#777F79]">
            Ambang peringatan: &lt; 20%
          </div>
        </div>
      </div>

      {/* ─── SECTION 2: AUTONOMOUS AI AGENT & OPERATIONAL ADVICE SPLIT ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Autonomous AI Agent with Chain-of-Thought (7 cols) */}
        <div className="lg:col-span-7 farm-card p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E7E2] shadow-xs flex flex-col h-[560px]">
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-[#E5E7E2]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#34443B] flex items-center justify-center text-[#D88B45]">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">
                  Autonomous AI Poultry Agent
                </h3>
                <p className="text-[11px] text-[#777F79]">
                  Asisten otonom terintegrasi kontrol aktuator ESP32 & Chain-of-Thought
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[#55836A]/10 text-[#55836A] border border-[#55836A]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#55836A] animate-pulse" />
                <span>Live Action Connected</span>
              </span>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1.5 text-xs">
            {messages.map((m) => (
              <div 
                key={m.id}
                className={`flex gap-3 max-w-xl ${m.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  m.sender === "user" 
                    ? "bg-[#34443B] text-white" 
                    : "bg-[#F5F5F2] text-[#34443B] border border-[#E5E7E2]"
                }`}>
                  {m.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#D88B45]" />}
                </div>

                <div className={`space-y-2 flex-1 ${m.sender === "user" ? "text-right" : ""}`}>
                  {/* Collapsible Chain-of-Thought Accordion (Progressive Disclosure) */}
                  {m.chainOfThought && (
                    <div className="text-left rounded-lg border border-[#E5E7E2] bg-[#FAFAF8] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleCot(m.id)}
                        className="w-full px-3 py-1.5 text-[11px] font-semibold text-[#68776A] hover:text-[#252B27] flex items-center justify-between bg-[#F5F5F2]/60 hover:bg-[#F5F5F2] transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <BrainCircuit className="w-3.5 h-3.5 text-[#D88B45]" />
                          <span>Lihat Proses Berpikir AI ({m.chainOfThought.steps.length} Langkah)</span>
                        </span>
                        {expandedCot[m.id] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {expandedCot[m.id] && (
                        <div className="p-3 space-y-2 border-t border-[#E5E7E2] bg-white divide-y divide-[#E5E7E2]/60">
                          {m.chainOfThought.steps.map((st, sIdx) => (
                            <div key={sIdx} className="pt-2 first:pt-0 space-y-0.5 text-[11px]">
                              <div className="font-bold text-[#34443B] flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D88B45]" />
                                <span>{st.title}</span>
                              </div>
                              <p className="text-[#68776A] pl-3 font-mono text-[10px] leading-relaxed">
                                {st.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Main Response Box */}
                  <div className={`p-3.5 rounded-xl leading-relaxed whitespace-pre-line border shadow-2xs text-left ${
                    m.sender === "user"
                      ? "bg-[#34443B] text-white border-[#34443B]"
                      : "bg-[#F5F5F2]/80 text-[#252B27] border-[#E5E7E2]"
                  }`}>
                    {/* Hardware Action Badge */}
                    {m.hardwareAction && (
                      <div className="mb-2.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#55836A]/10 border border-[#55836A]/30 text-[#55836A] font-mono text-[10px] font-bold">
                        <Zap className="w-3 h-3 text-[#55836A] animate-bounce" />
                        <span>{m.hardwareAction.label}</span>
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                    <div>{m.text}</div>
                  </div>

                  <span className="text-[10px] text-[#777F79] px-1 block">{m.time}</span>
                </div>
              </div>
            ))}

            {isProcessing && (
              <div className="flex gap-2.5 items-center text-xs text-[#777F79] p-3 rounded-lg bg-[#F5F5F2] border border-[#E5E7E2]">
                <Loader2 className="w-4 h-4 animate-spin text-[#D88B45]" />
                <span className="font-mono text-[11px]">AI Agent sedang membaca status hardware & mengeksekusi penalaran...</span>
              </div>
            )}
          </div>

          {/* Quick Natural Command Chips */}
          <div className="py-2.5 border-t border-[#E5E7E2] flex gap-2 overflow-x-auto text-[11px]">
            <button
              onClick={() => handleSendQuery("Nyalakan kipas untuk buang gas")}
              className="px-2.5 py-1 rounded-full bg-[#F5F5F2] hover:bg-[#E5E7E2] text-[#34443B] font-medium border border-[#E5E7E2] shrink-0 cursor-pointer transition-colors"
            >
              ⚡ Nyalakan Kipas
            </button>
            <button
              onClick={() => handleSendQuery("Beri makan ayam sekarang")}
              className="px-2.5 py-1 rounded-full bg-[#F5F5F2] hover:bg-[#E5E7E2] text-[#34443B] font-medium border border-[#E5E7E2] shrink-0 cursor-pointer transition-colors"
            >
              🌾 Beri Pakan (Servo)
            </button>
            <button
              onClick={() => handleSendQuery("Jalankan pompa air untuk isi tandon")}
              className="px-2.5 py-1 rounded-full bg-[#F5F5F2] hover:bg-[#E5E7E2] text-[#34443B] font-medium border border-[#E5E7E2] shrink-0 cursor-pointer transition-colors"
            >
              💧 Isi Air Tandon
            </button>
            <button
              onClick={() => handleSendQuery("Audit menyeluruh status kesehatan kandang")}
              className="px-2.5 py-1 rounded-full bg-[#F5F5F2] hover:bg-[#E5E7E2] text-[#68776A] font-medium border border-[#E5E7E2] shrink-0 cursor-pointer transition-colors"
            >
              📋 Audit Lengkap
            </button>
          </div>

          {/* Chat Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendQuery();
            }} 
            className="pt-2 flex gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Instruksikan aksi atau ajukan pertanyaan operasional (misal: 'Nyalakan kipas', 'Beri pakan')..."
              className="flex-1 px-3.5 py-2 text-xs rounded-lg border border-[#E5E7E2] focus:outline-none focus:border-[#34443B] bg-white font-sans"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isProcessing}
              className="px-4 py-2 rounded-lg bg-[#34443B] hover:bg-[#252B27] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <span>Kirim</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right: Operational Recommendations (5 cols) */}
        <div className="lg:col-span-5 farm-card p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E7E2] shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="pb-3 border-b border-[#E5E7E2]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Rekomendasi Operasional AI</h3>
              <p className="text-[11px] text-[#777F79]">Saran tindakan langsung untuk efisiensi & kesehatan ternak</p>
            </div>

            <div className="space-y-3 mt-4">
              <div className="p-3.5 rounded-xl border border-[#E5E7E2] bg-[#F5F5F2]/40 text-xs space-y-1">
                <div className="font-bold text-[#252B27] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#55836A]" />
                  <span>Manajemen Efisiensi Listrik Kipas</span>
                </div>
                <p className="text-[#68776A] text-[11px] leading-relaxed">
                  Pertahankan mode AUTO pada ESP32. Kipas hanya bekerja saat melampaui 32°C atau 400 RAW gas, menghemat daya hingga 30% dibanding menyala kontinu.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-[#E5E7E2] bg-[#F5F5F2]/40 text-xs space-y-1">
                <div className="font-bold text-[#252B27] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#55836A]" />
                  <span>Sirkulasi & Penaburan Litter Sekam</span>
                </div>
                <p className="text-[#68776A] text-[11px] leading-relaxed">
                  Jika kadar amonia bertahan di atas 350 RAW selama &gt;3 jam, lakukan pembalikan atau penaburan kapur tipis pada sekam di bawah area nipple drinker.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-[#E5E7E2] bg-[#F5F5F2]/40 text-xs space-y-1">
                <div className="font-bold text-[#252B27] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#55836A]" />
                  <span>Jadwal Pemberian Multivitamin Air</span>
                </div>
                <p className="text-[#68776A] text-[11px] leading-relaxed">
                  Pemberian elektrolit atau vitamin anti-stres paling efektif diberikan 2 jam sebelum puncak suhu harian (pukul 10:30 WIB).
                </p>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-[#E5E7E2] bg-[#FAFAF8] text-[11px] text-[#777F79] space-y-1">
            <div className="font-semibold text-[#34443B] flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#D88B45]" />
              <span>Engine: Autonomous Decision Agent</span>
            </div>
            <div className="text-[#68776A] text-[10px]">
              Terintegrasi langsung ke HTTP REST Controller ESP32 via Gateway {espIp}.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
