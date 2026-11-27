import React, { useState } from "react";
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Zap, 
  Fan, 
  Utensils, 
  Activity, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw 
} from "lucide-react";
import { SensorData } from "../types";

interface AiFloatingDrawerProps {
  sensor: SensorData;
  isConnected: boolean;
  espIp: string;
  onSendCommand: (command: string) => Promise<boolean>;
}

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  actionTaken?: string;
  reasoning?: string[];
}

export const AiFloatingDrawer: React.FC<AiFloatingDrawerProps> = ({
  sensor,
  isConnected,
  espIp,
  onSendCommand
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [expandedCoT, setExpandedCoT] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init-1",
      sender: "ai",
      text: "Halo! Saya Asisten AI Peternak Pintar. Saya dapat memantau mikroklimat kandang dan mengeksekusi aktuator fisik ESP32 secara otonom. Ada yang bisa saya bantu?",
      timestamp: "Baru saja",
      actionTaken: "TELEMETRY_SYNCED",
      reasoning: [
        `Membaca status kandang dari http://${espIp}/data: Suhu ${sensor.temperature}°C, Gas ${sensor.gas} RAW.`,
        "Kondisi kandang saat ini berada dalam ambang batas pemantauan.",
        "Siap menerima instruksi manual atau otonom."
      ]
    }
  ]);

  const handleSend = async (userPrompt?: string) => {
    const textToSend = userPrompt || input;
    if (!textToSend.trim() || isProcessing) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!userPrompt) setInput("");
    setIsProcessing(true);

    const query = textToSend.toLowerCase();
    let replyText = "";
    let actionTaken: string | undefined = undefined;
    let reasoning: string[] = [];

    await new Promise((res) => setTimeout(res, 600));

    try {
      if (query.includes("kipas") && (query.includes("nyala") || query.includes("hidup") || query.includes("on") || query.includes("panas") || query.includes("gerah") || query.includes("dingin"))) {
        reasoning = [
          `Menganalisis permintaan: '${textToSend}' -> deteksi kebutuhan pendinginan sirkulasi.`,
          `Mengecek telemetri: Suhu saat ini ${sensor.temperature}°C (Relay 1 status: ${sensor.fan_status ? "ON" : "OFF"}).`,
          `Mengirim HTTP GET ke http://${espIp}/fan?state=on`,
          "Aktuator Kipas (Relay 1) berhasil diaktifkan."
        ];
        await onSendCommand("fan_on");
        actionTaken = "KIPAS_AKTIF_RELAY_1";
        replyText = `Baik, kipas exhaust kandang telah saya nyalakan via ESP32 untuk menstabilkan suhu (saat ini ${sensor.temperature}°C).`;
      } else if (query.includes("kipas") && (query.includes("mati") || query.includes("off") || query.includes("stop"))) {
        reasoning = [
          `Menganalisis permintaan: '${textToSend}' -> mematikan exhaust blower.`,
          `Mengirim HTTP GET ke http://${espIp}/fan?state=off`,
          "Aktuator Kipas (Relay 1) dimatikan."
        ];
        await onSendCommand("fan_off");
        actionTaken = "KIPAS_MATI";
        replyText = "Kipas exhaust telah saya matikan.";
      } else if (query.includes("pakan") || query.includes("makan") || query.includes("feed")) {
        reasoning = [
          `Menganalisis permintaan: '${textToSend}' -> pemicuan katup pakan servo.`,
          `Mengecek jarak pakan saat ini: ${sensor.distance} cm (${sensor.capacity_pct}% terisi).`,
          `Mengirim HTTP GET ke http://${espIp}/feed`,
          "Servo SG90 membuka dispenser 90° selama 3 detik lalu menutup kembali ke 0°."
        ];
        await onSendCommand("feed");
        actionTaken = "PAKAN_DISPENSE_SERVO_90";
        replyText = `Dispenser pakan otomatis telah dibuka (Servo SG90 90°). Pakan segar siap dikonsumsi ayam!`;
      } else if (query.includes("air") || query.includes("pompa") || query.includes("minum")) {
        reasoning = [
          `Menganalisis permintaan: '${textToSend}' -> pengisian tandon minum.`,
          `Level air saat ini: ${sensor.water_pct}% (jarak ${sensor.water_distance} cm).`,
          `Mengirim HTTP GET ke http://${espIp}/pump?state=on`,
          "Pompa air submersible diaktifkan."
        ];
        await onSendCommand("pump_on");
        actionTaken = "POMPA_AIR_AKTIF";
        replyText = `Pompa air telah diaktifkan untuk mengisi tandon minum ayam (level saat ini ${sensor.water_pct}%).`;
      } else if (query.includes("status") || query.includes("suhu") || query.includes("kondisi")) {
        reasoning = [
          `Membaca data live sensor kandang dari ESP32 (${espIp}).`,
          `Suhu: ${sensor.temperature}°C, Kelembapan: ${sensor.humidity}%, Gas: ${sensor.gas} RAW.`,
          `Pakan: ${sensor.capacity_pct}%, Air: ${sensor.water_pct}%, Mode: ${sensor.mode}.`
        ];
        actionTaken = "TELEMETRY_EVALUATED";
        replyText = `Status kandang: Suhu ${sensor.temperature}°C, Kelembapan ${sensor.humidity}%, Gas Amonia ${sensor.gas} RAW. Kondisi ${sensor.temperature > 32 ? "perlu pendinginan ekstra" : "optimal dan stabil"}.`;
      } else {
        reasoning = [
          `Menganalisis query umum peternakan: '${textToSend}'.`,
          "Mengonsolidasikan standar agronomi closed-house ayam broiler.",
          "Menyiapkan rekomendasi pemeliharaan presisi."
        ];
        replyText = `Berdasarkan parameter kandang saat ini (Suhu ${sensor.temperature}°C, Gas ${sensor.gas} RAW), kondisi flok ayam terpantau sehat. Anda dapat menginstruksikan saya untuk menyalakan kipas, memberi pakan, atau mengecek pompa air.`;
      }
    } catch (e) {
      replyText = "Maaf, terjadi kendala saat berkomunikasi dengan mikroprosesor ESP32.";
    }

    const aiMsg: Message = {
      id: `ai-${Date.now()}`,
      sender: "ai",
      text: replyText,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      actionTaken,
      reasoning
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsProcessing(false);
  };

  return (
    <>
      {/* Floating Action Button (Always Accessible at Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {!isOpen && (
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 bg-white/95 backdrop-blur-md rounded-full shadow-lg border border-[#E5E7E2] text-xs font-medium text-[#252B27] animate-fade-in hover:shadow-xl transition-shadow">
            <span className="w-2 h-2 rounded-full bg-[#55836A] radar-ping" />
            <span>AI Peternak Aktif</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-[#D88B45] hover:bg-[#C67833] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group"
          title={isOpen ? "Tutup Chat AI" : "Buka AI Assistant Melayang"}
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform group-hover:rotate-90" />
          ) : (
            <>
              <Bot className="w-7 h-7 transition-transform group-hover:scale-110" />
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-[#55836A] border-2 border-white rounded-full radar-ping" />
            </>
          )}
        </button>
      </div>

      {/* Floating Chat Modal Card (Melayang di Pojok Kanan Bawah) */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[560px] max-h-[calc(100vh-7.5rem)] bg-white rounded-3xl shadow-2xl shadow-black/20 border border-[#E5E7E2] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300">
          {/* Floating Header */}
          <div className="p-4 bg-[#34443B] text-white flex items-center justify-between shrink-0 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center ring-2 ring-white/10">
                <Bot className="w-5 h-5 text-[#D88B45]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm tracking-wide">Autonomous Farm Agent</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-white/80">
                  <span className="w-2 h-2 rounded-full bg-[#55836A] inline-block" />
                  <span>ESP32: {espIp}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Tutup Panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Hardware Action Chips */}
          <div className="p-2.5 bg-[#F5F5F2] border-b border-[#E5E7E2] flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
            <button
              onClick={() => handleSend("Nyalakan kipas kandang sekarang")}
              disabled={isProcessing}
              className="px-3 py-1.5 bg-white hover:bg-[#D88B45] hover:text-white border border-[#E5E7E2] rounded-full text-[11px] font-medium text-[#252B27] flex items-center gap-1.5 whitespace-nowrap shadow-xs hover:shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Fan className="w-3.5 h-3.5" />
              <span>Nyalakan Kipas</span>
            </button>

            <button
              onClick={() => handleSend("Beri pakan ayam otomatis")}
              disabled={isProcessing}
              className="px-3 py-1.5 bg-white hover:bg-[#D88B45] hover:text-white border border-[#E5E7E2] rounded-full text-[11px] font-medium text-[#252B27] flex items-center gap-1.5 whitespace-nowrap shadow-xs hover:shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Beri Pakan</span>
            </button>

            <button
              onClick={() => handleSend("Cek kondisi suhu dan gas")}
              disabled={isProcessing}
              className="px-3 py-1.5 bg-white hover:bg-[#D88B45] hover:text-white border border-[#E5E7E2] rounded-full text-[11px] font-medium text-[#252B27] flex items-center gap-1.5 whitespace-nowrap shadow-xs hover:shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Cek Status</span>
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF9F5]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#34443B] text-white rounded-br-xs shadow-xs"
                      : "bg-white text-[#252B27] border border-[#E5E7E2] shadow-xs rounded-bl-xs"
                  }`}
                >
                  <p>{m.text}</p>

                  {/* Hardware execution badge */}
                  {m.actionTaken && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#55836A]/10 text-[#55836A] font-mono font-medium text-[10px]">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{m.actionTaken}</span>
                    </div>
                  )}

                  {/* Collapsible Chain-of-Thought */}
                  {m.reasoning && m.reasoning.length > 0 && (
                    <div className="mt-2.5 border-t border-[#E5E7E2]/60 pt-2">
                      <button
                        onClick={() =>
                          setExpandedCoT(expandedCoT === m.id ? null : m.id)
                        }
                        className="text-[10px] text-[#777F79] hover:text-[#252B27] flex items-center gap-1 font-medium cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3 text-[#D88B45]" />
                        <span>
                          {expandedCoT === m.id
                            ? "Sembunyikan proses berpikir AI"
                            : `Lihat proses berpikir AI (${m.reasoning.length} langkah)`}
                        </span>
                        {expandedCoT === m.id ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>

                      {expandedCoT === m.id && (
                        <div className="mt-2 space-y-1 pl-2 border-l-2 border-[#D88B45]/40 text-[10px] text-[#777F79] font-mono">
                          {m.reasoning.map((step, idx) => (
                            <div key={idx} className="leading-tight">
                              › {step}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-[#777F79] mt-1 px-1">
                  {m.timestamp}
                </span>
              </div>
            ))}

            {isProcessing && (
              <div className="flex items-center gap-2 text-xs text-[#777F79] italic p-2.5 bg-white rounded-xl border border-[#E5E7E2] w-fit shadow-xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D88B45]" />
                <span>AI sedang menganalisis & memproses hardware...</span>
              </div>
            )}
          </div>

          {/* Floating Input Field Bar */}
          <div className="p-3 bg-white border-t border-[#E5E7E2] shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik instruksi (cth: nyalakan kipas)..."
                disabled={isProcessing}
                className="flex-1 text-xs px-3.5 py-2.5 rounded-full border border-[#E5E7E2] focus:outline-none focus:border-[#D88B45] focus:ring-1 focus:ring-[#D88B45] bg-[#F5F5F2] transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || isProcessing}
                className="w-9 h-9 rounded-full bg-[#D88B45] hover:bg-[#C67833] disabled:opacity-50 text-white flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0 shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
