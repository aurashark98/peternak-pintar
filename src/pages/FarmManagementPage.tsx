import React, { useState } from "react";
import { 
  Thermometer, 
  Layers, 
  Droplets, 
  Wind, 
  ArrowRight,
  Gauge
} from "lucide-react";
import { NavMenu } from "../types";
import coopInteriorImg from "../assets/images/coop-interior.jpg";
import feedingLineImg from "../assets/images/feeding-line.jpg";

interface FarmManagementPageProps {
  onNavigate: (menu: NavMenu) => void;
}

export const FarmManagementPage: React.FC<FarmManagementPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<"temp" | "feed" | "water" | "vent" | "gas">("temp");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#68776A]">
          <span className="w-2 h-2 rounded-full bg-[#D88B45]" />
          <span>SOP Operasional Agribisnis</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#252B27] leading-tight">
          Panduan Pengelolaan Operasional Kandang Tertutup Modern
        </h1>
        <p className="text-base text-[#777F79] leading-relaxed">
          Standar Operasional Prosedur (SOP) pengelolaan closed-house berbasis otomasi sensorik untuk memaksimalkan bobot panen (average daily gain) dan menekan rasio konversi pakan (FCR).
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#E5E7E2] pb-4">
        <button
          onClick={() => setActiveTab("temp")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "temp"
              ? "bg-[#34443B] text-white shadow-sm"
              : "bg-white text-[#252B27] border border-[#E5E7E2] hover:bg-[#F5F5F2]"
          }`}
        >
          <Thermometer className="w-4 h-4" />
          <span>Suhu & Kelembaban</span>
        </button>

        <button
          onClick={() => setActiveTab("feed")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "feed"
              ? "bg-[#34443B] text-white shadow-sm"
              : "bg-white text-[#252B27] border border-[#E5E7E2] hover:bg-[#F5F5F2]"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Manajemen Pakan</span>
        </button>

        <button
          onClick={() => setActiveTab("water")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "water"
              ? "bg-[#34443B] text-white shadow-sm"
              : "bg-white text-[#252B27] border border-[#E5E7E2] hover:bg-[#F5F5F2]"
          }`}
        >
          <Droplets className="w-4 h-4" />
          <span>Manajemen Air Minum</span>
        </button>

        <button
          onClick={() => setActiveTab("vent")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "vent"
              ? "bg-[#34443B] text-white shadow-sm"
              : "bg-white text-[#252B27] border border-[#E5E7E2] hover:bg-[#F5F5F2]"
          }`}
        >
          <Wind className="w-4 h-4" />
          <span>Sistem Ventilasi</span>
        </button>

        <button
          onClick={() => setActiveTab("gas")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "gas"
              ? "bg-[#34443B] text-white shadow-sm"
              : "bg-white text-[#252B27] border border-[#E5E7E2] hover:bg-[#F5F5F2]"
          }`}
        >
          <Gauge className="w-4 h-4" />
          <span>Pemantauan Gas Amonia</span>
        </button>
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E7E2] shadow-sm">
        {activeTab === "temp" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
              <div>
                <span className="text-xs font-mono font-bold text-[#D88B45]">Pilar 01</span>
                <h3 className="font-serif text-2xl font-bold text-[#252B27]">
                  Manajemen Suhu & Kelembaban Mikroklimat
                </h3>
              </div>
              <div className="text-xs font-mono text-[#34443B] bg-[#F5F5F2] px-3 py-1.5 rounded border border-[#E5E7E2]">
                Target Ideal: 24.0°C – 28.0°C | RH: 50% – 65%
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-xs text-[#777F79] leading-relaxed">
                <p>
                  Ayam tidak memiliki kelenjar keringat sehingga sangat sensitif terhadap tekanan panas (heat stress). Kenaikan suhu di atas 30°C menyebabkan ayam terengah-engah (panting), konsumsi pakan merosot hingga 30%, dan memicu asidosis metabolik.
                </p>
                <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2 text-[#252B27]">
                  <h4 className="font-serif font-bold text-sm">Logika Otomasi ESP32:</h4>
                  <ul className="space-y-1 list-disc pl-4 text-xs text-[#777F79]">
                    <li>Jika Suhu &gt; 32.0°C: Relay 1 (GPIO 23) Kipas Tunnel Otomatis <span className="font-semibold text-[#55836A]">ON</span>.</li>
                    <li>Jika Suhu &lt;= 32.0°C dan Gas Aman: Relay 1 Kipas Otomatis <span className="font-semibold text-[#777F79]">OFF</span>.</li>
                    <li>Sensor DHT11 ditempatkan di tengah kandang setinggi tubuh ayam (30 cm dari lantai).</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E5E7E2]">
                <img
                  src={coopInteriorImg}
                  alt="Coop Interior"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "feed" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
              <div>
                <span className="text-xs font-mono font-bold text-[#D88B45]">Pilar 02</span>
                <h3 className="font-serif text-2xl font-bold text-[#252B27]">
                  Manajemen Pakan & Silo Nirsentuh
                </h3>
              </div>
              <div className="text-xs font-mono text-[#D88B45] bg-[#F5F5F2] px-3 py-1.5 rounded border border-[#E5E7E2]">
                Ultrasonic HC-SR04 #1 & Servo PWM GPIO 13
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-xs text-[#777F79] leading-relaxed">
                <p>
                  Pemberian pakan dilakukan secara ad-libitum (selalu tersedia) dengan corong dispenser higienis. Sensor ultrasonik pertama mengukur ketinggian tumpukan pakan di dalam corong silo penampung.
                </p>
                <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2 text-[#252B27]">
                  <h4 className="font-serif font-bold text-sm">Metode Kerja Dispenser Pakan:</h4>
                  <ul className="space-y-1 list-disc pl-4 text-xs text-[#777F79]">
                    <li>Saat tombol "Beri Pakan" ditekan atau jadwal otomatis tiba: Servo motor (GPIO 13) berotasi membuka corong dispenser.</li>
                    <li>Setelah 1.5 detik, servo kembali ke posisi tertutup (0°) untuk mencegah luapan pakan.</li>
                    <li>Ketika kapasitas pakan tersisa &lt; 20%, sistem memunculkan peringatan pengisian silo.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E5E7E2]">
                <img
                  src={feedingLineImg}
                  alt="Feeding Line"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "water" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
              <div>
                <span className="text-xs font-mono font-bold text-[#55836A]">Pilar 03</span>
                <h3 className="font-serif text-2xl font-bold text-[#252B27]">
                  Manajemen Air Minum & Pompa Otomatis
                </h3>
              </div>
              <div className="text-xs font-mono text-[#55836A] bg-[#F5F5F2] px-3 py-1.5 rounded border border-[#E5E7E2]">
                Ultrasonic HC-SR04 #2 & Relay Pompa GPIO 22
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-xs text-[#777F79] leading-relaxed">
                <p>
                  Konsumsi air ayam broiler adalah 1.8 hingga 2 kali lipat dari konsumsi pakan. Kekurangan air selama beberapa jam dapat menurunkan nafsu makan secara permanen dan menyebabkan dehidrasi parah.
                </p>
                <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-2 text-[#252B27]">
                  <h4 className="font-serif font-bold text-sm">Otomasi Pengisian Tandon:</h4>
                  <ul className="space-y-1 list-disc pl-4 text-xs text-[#777F79]">
                    <li>Sensor ultrasonik kedua memantau jarak permukaan air di tandon utama.</li>
                    <li>Jika kapasitas air &lt; 20%: Relay 2 (GPIO 22) Pompa Air Otomatis <span className="font-semibold text-[#55836A]">ON</span>.</li>
                    <li>Setelah tandon terisi penuh: Relay 2 Pompa Air Otomatis <span className="font-semibold text-[#777F79]">OFF</span>.</li>
                  </ul>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-4">
                <h4 className="font-serif font-bold text-sm text-[#252B27]">Parameter Standar Kualitas Air</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#E5E7E2]">
                    <span>pH Air Target:</span>
                    <span className="font-mono font-bold text-[#34443B]">6.5 – 7.5</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#E5E7E2]">
                    <span>Suhu Air Minum:</span>
                    <span className="font-mono font-bold text-[#34443B]">18.0°C – 22.0°C</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#E5E7E2]">
                    <span>Klorinasi Sisa:</span>
                    <span className="font-mono font-bold text-[#34443B]">2 – 3 ppm</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>E. coli & Coliform:</span>
                    <span className="font-mono font-bold text-[#55836A]">0 CFU / 100 ml (Steril)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "vent" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
              <div>
                <span className="text-xs font-mono font-bold text-[#34443B]">Pilar 04</span>
                <h3 className="font-serif text-2xl font-bold text-[#252B27]">
                  Sistem Ventilasi Tunnel & Pertukaran Udara
                </h3>
              </div>
              <div className="text-xs font-mono text-[#34443B] bg-[#F5F5F2] px-3 py-1.5 rounded border border-[#E5E7E2]">
                Tekanan Negatif: 20 – 30 Pascal
              </div>
            </div>

            <div className="space-y-4 text-xs text-[#777F79] leading-relaxed">
              <p>
                Sistem ventilasi closed-house menggunakan prinsip terowongan (tunnel ventilation). Udara ditarik masuk melalui evaporative cooling pad di ujung depan kandang, mengalir menyusuri seluruh panjang kandang menghasilkan efek wind-chill (pendinginan hembusan angin 2.5 m/s), lalu dihembuskan keluar oleh kipas exhaust di ujung belakang.
              </p>
            </div>
          </div>
        )}

        {activeTab === "gas" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
              <div>
                <span className="text-xs font-mono font-bold text-[#C65348]">Pilar 05</span>
                <h3 className="font-serif text-2xl font-bold text-[#252B27]">
                  Pemantauan Gas Amonia & Polutan Kandang
                </h3>
              </div>
              <div className="text-xs font-mono text-[#C65348] bg-[#F5F5F2] px-3 py-1.5 rounded border border-[#E5E7E2]">
                MQ Gas Sensor ADC GPIO 34 | Threshold: &lt; 400 RAW
              </div>
            </div>

            <div className="space-y-4 text-xs text-[#777F79] leading-relaxed">
              <p>
                Amonia (NH3) terbentuk dari dekomposisi asam urat feses oleh bakteri di sekam lantai. Kadar amonia di atas 20 ppm (atau &gt; 400 RAW) dapat merusak silia trakea ayam, membuat saluran pernapasan rentan terhadap infeksi Colibacillosis dan Chronic Respiratory Disease (CRD).
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between p-8 rounded-xl bg-[#34443B] text-white gap-4">
        <div>
          <h4 className="font-serif text-lg font-bold">Ingin Melihat Skematik & Teknologi Hardware?</h4>
          <p className="text-xs text-[#C5CAC6] mt-1">Pelajari detail wiring GPIO ESP32, sensor DHT11, MQ, dan ultrasonik.</p>
        </div>
        <button
          onClick={() => onNavigate("technology")}
          className="px-6 py-3 bg-[#D88B45] hover:bg-[#C27835] text-white text-xs font-semibold rounded-lg flex items-center gap-2 cursor-pointer"
        >
          <span>Buka Smart Technology</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
