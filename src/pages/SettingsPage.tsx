import React, { useState } from "react";
import { 
  Settings, 
  Radio, 
  Sliders, 
  Check, 
  Save, 
  RotateCcw, 
  Cpu, 
  Warehouse,
  ShieldCheck,
  Wifi,
  Send
} from "lucide-react";
import { FarmThresholdSettings } from "../types";

interface SettingsPageProps {
  espIp: string;
  onUpdateIp: (ip: string) => void;
  settings: FarmThresholdSettings;
  onUpdateSettings: (settings: FarmThresholdSettings) => void;
  isConnected: boolean;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  espIp,
  onUpdateIp,
  settings,
  onUpdateSettings,
  isConnected
}) => {
  const [formIp, setFormIp] = useState(espIp);
  const [formData, setFormData] = useState<FarmThresholdSettings>(settings);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [waNumber, setWaNumber] = useState("+62 812-3456-7890");
  const [telegramId, setTelegramId] = useState("@SmartPoultry_AlertBot");
  const [showWaModal, setShowWaModal] = useState(false);

  const handleSendTestWa = () => {
    setShowWaModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (formIp.trim() !== espIp) {
      onUpdateIp(formIp.trim());
    }
    onUpdateSettings(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200 text-[#252B27]">
      {/* ─── HEADER BAR ─── */}
      <div className="farm-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-[#252B27] flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#34443B]" />
            <span>Pengaturan Sistem & Parameter Ambang Batas</span>
          </h2>
          <p className="text-[11px] text-[#777F79]">Konfigurasi alamat gateway ESP32, ambang alarm sensor, dan informasi kawanan ternak</p>
        </div>

        {saveSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#55836A]/10 border border-[#55836A]/30 text-[#55836A] text-xs font-semibold">
            <Check className="w-3.5 h-3.5" />
            <span>Pengaturan Berhasil Disimpan</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Section 1: ESP32 Hardware Gateway */}
        <div className="farm-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#D88B45]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Konfigurasi Jaringan ESP32 Gateway</h3>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              isConnected ? "bg-[#55836A]/10 text-[#55836A]" : "bg-[#D99A35]/15 text-[#D99A35]"
            }`}>
              {isConnected ? "KONEKSI AKTIF" : "OFFLINE"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Alamat IP ESP32 (Port 80)
              </label>
              <input
                type="text"
                value={formIp}
                onChange={(e) => setFormIp(e.target.value)}
                placeholder="10.218.11.240"
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
              <p className="text-[11px] text-[#777F79] mt-1">
                IP statis/DHCP yang dicetak di Shell Thonny saat ESP32 terhubung ke Wi-Fi.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Identitas Hardware
              </label>
              <input
                type="text"
                disabled
                value="ESP32 DevKit V1 (MicroPython non-blocking HTTP REST)"
                className="w-full px-3 py-2 text-xs bg-[#F5F5F2] rounded-md border border-[#E5E7E2] text-[#68776A]"
              />
              <p className="text-[11px] text-[#777F79] mt-1">
                7 Pin Perangkat Keras: D4 (DHT), D34 (MQ), D5/18 (Pakan), D19/21 (Air), D13 (Servo), D23 (Kipas), D22 (Pompa).
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Environmental Threshold Settings */}
        <div className="farm-card p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#E5E7E2]">
            <Sliders className="w-4 h-4 text-[#34443B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Ambang Batas Alarm Mikroklimat</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Batas Suhu Maksimal (°C)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.tempMax}
                onChange={(e) => setFormData({ ...formData, tempMax: parseFloat(e.target.value) || 32 })}
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
              <p className="text-[11px] text-[#777F79] mt-1">Pemicu exhaust fan otomatis jika terlampaui.</p>
            </div>

            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Batas Gas Amonia Maksimal (RAW)
              </label>
              <input
                type="number"
                value={formData.gasMax}
                onChange={(e) => setFormData({ ...formData, gasMax: parseInt(e.target.value) || 400 })}
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
              <p className="text-[11px] text-[#777F79] mt-1">Pemicu alarm sirkulasi udara kotor.</p>
            </div>

            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Batas Minimal Cadangan Air (%)
              </label>
              <input
                type="number"
                value={formData.waterMin}
                onChange={(e) => setFormData({ ...formData, waterMin: parseInt(e.target.value) || 20 })}
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
              <p className="text-[11px] text-[#777F79] mt-1">Pemicu otomatis pompa pengisi tandon.</p>
            </div>
          </div>
        </div>

        {/* Section 3: Farm Batch Metadata */}
        <div className="farm-card p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#E5E7E2]">
            <Warehouse className="w-4 h-4 text-[#34443B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">Informasi Kawanan Ternak Broiler</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Identitas Kandang
              </label>
              <input
                type="text"
                value={formData.coopId}
                onChange={(e) => setFormData({ ...formData, coopId: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Populasi Ayam (Ekor)
              </label>
              <input
                type="number"
                value={formData.flockPopulation}
                onChange={(e) => setFormData({ ...formData, flockPopulation: parseInt(e.target.value) || 2500 })}
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Umur Ayam (Hari)
              </label>
              <input
                type="number"
                value={formData.flockAgeDays}
                onChange={(e) => setFormData({ ...formData, flockAgeDays: parseInt(e.target.value) || 24 })}
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Integrasi Notifikasi WhatsApp & Telegram Alert (Feature #5B) */}
        <div className="farm-card p-5 space-y-4 rounded-xl bg-white border border-[#E5E7E2]">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7E2]">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-[#25D366]/15 flex items-center justify-center text-[#25D366]">
                <Send className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">
                Integrasi Notifikasi Darurat (WhatsApp & Telegram Webhook)
              </h3>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#55836A]/10 text-[#55836A]">
              WEBHOOK ACTIVE
            </span>
          </div>

          <p className="text-xs text-[#777F79]">
            Kirim peringatan otomatis ke nomor pengawas/supervisor kandang saat parameter mikroklimat melampaui batas bahaya.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Nomor WhatsApp Supervisor
              </label>
              <input
                type="text"
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
                placeholder="+62 812-3456-7890"
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
              <p className="text-[10px] text-[#777F79] mt-1">
                Format internasional (+62) untuk gateway WhatsApp API / Fonnte.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-[#252B27] block mb-1">
                Telegram Chat ID / Bot Token
              </label>
              <input
                type="text"
                value={telegramId}
                onChange={(e) => setTelegramId(e.target.value)}
                placeholder="@SmartPoultry_AlertBot"
                className="w-full px-3 py-2 text-xs font-mono rounded-md border border-[#E5E7E2] focus:outline-none focus:border-[#34443B]"
              />
              <p className="text-[10px] text-[#777F79] mt-1">
                Saluran siaga darurat kedua jika koneksi seluler lambat.
              </p>
            </div>
          </div>

          {/* Alert Trigger Toggles */}
          <div className="pt-2">
            <label className="text-xs font-bold text-[#252B27] block mb-2">
              Kondisi Pemicu Peringatan Darurat:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#68776A]">
              <label className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E5E7E2] bg-[#F5F5F2]/40 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#D88B45] rounded" />
                <span>Heat Stress (Suhu &gt; {formData.tempMax}°C)</span>
              </label>
              <label className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E5E7E2] bg-[#F5F5F2]/40 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#D88B45] rounded" />
                <span>Emisi Gas Amonia Tinggi (&gt; {formData.gasMax} RAW)</span>
              </label>
              <label className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E5E7E2] bg-[#F5F5F2]/40 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#D88B45] rounded" />
                <span>Cadangan Air Minum Kritis (&lt; {formData.waterMin}%)</span>
              </label>
              <label className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E5E7E2] bg-[#F5F5F2]/40 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#D88B45] rounded" />
                <span>Stok Silo Pakan Menipis (&lt; {formData.feedMin}%)</span>
              </label>
            </div>
          </div>

          {/* Test WhatsApp Action */}
          <div className="pt-2 flex items-center justify-between border-t border-[#E5E7E2]">
            <span className="text-[11px] text-[#777F79]">
              Uji coba pengiriman payload notifikasi ke nomor terdaftar.
            </span>
            <button
              type="button"
              onClick={handleSendTestWa}
              className="px-3.5 py-2 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim Pesan Tes WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-md bg-[#34443B] hover:bg-[#252B27] text-white text-xs font-bold flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#D88B45]" />
            <span>Simpan Seluruh Pengaturan</span>
          </button>
        </div>
      </form>

      {/* WhatsApp Message Preview Modal */}
      {showWaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl border border-[#E5E7E2] shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                  SPF
                </div>
                <div>
                  <h4 className="font-bold text-sm">Smart Poultry Farm Bot</h4>
                  <p className="text-[10px] text-white/80 font-mono">Kepada: {waNumber}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowWaModal(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal WhatsApp Chat Bubble */}
            <div className="p-4 bg-[#EFEAE2] min-h-[220px] flex flex-col justify-center">
              <div className="bg-white p-3.5 rounded-lg rounded-tl-none shadow-sm max-w-sm space-y-2 text-xs text-[#252B27] font-mono leading-relaxed">
                <div className="font-bold text-[#C65348] border-b border-[#E5E7E2] pb-1.5 flex items-center gap-1.5">
                  <span>🚨 [SMART POULTRY FARM - DARURAT]</span>
                </div>
                <div>
                  <strong>Kandang:</strong> {formData.coopId}<br />
                  <strong>Waktu:</strong> {new Date().toLocaleString("id-ID")}<br />
                  <strong>Status:</strong> PERINGATAN GAS AMONIA TINGGI
                </div>
                <div className="bg-[#F5F5F2] p-2 rounded text-[11px] space-y-0.5">
                  <div>• Suhu Udara: 24.0°C (Normal)</div>
                  <div className="text-[#C65348] font-bold">• Gas Amonia: 617 RAW (⚠️ &gt; 400 RAW)</div>
                  <div>• Stok Pakan: 62% (Stabil)</div>
                  <div className="text-[#C65348] font-bold">• Level Air: 5% (⚠️ Kritis)</div>
                </div>
                <div className="text-[10px] text-[#68776A]">
                  <strong>Tindakan Otomatis ESP32:</strong><br />
                  ✓ Relay 1 Kipas Ekshaust: AKTIF (ON)<br />
                  ✓ Relay 2 Pompa Air: AKTIF (ON)
                </div>
                <div className="pt-1 text-[9px] text-right text-[#777F79]">
                  {new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} • ✓✓
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-[#F5F5F2] border-t border-[#E5E7E2] flex items-center justify-between text-xs">
              <span className="text-[#55836A] font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Simulasi Webhook HTTP 200 OK</span>
              </span>
              <button
                onClick={() => setShowWaModal(false)}
                className="px-3.5 py-1.5 rounded bg-[#34443B] text-white font-medium hover:bg-[#252B27] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
