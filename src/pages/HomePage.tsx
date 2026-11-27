import React from "react";
import { 
  ArrowRight, 
  Activity, 
  ShieldCheck, 
  Thermometer, 
  Droplets, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Zap,
  Compass
} from "lucide-react";
import { SensorData, NavMenu } from "../types";
import heroFarmImg from "../assets/images/hero-farm.jpg";
import vetImg from "../assets/images/biosecurity-vet.jpg";
import feedingLineImg from "../assets/images/feeding-line.jpg";
import coopInteriorImg from "../assets/images/coop-interior.jpg";
import iotTabletImg from "../assets/images/iot-tablet.jpg";

interface HomePageProps {
  sensor: SensorData;
  isConnected: boolean;
  onNavigate: (menu: NavMenu) => void;
  espIp: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  sensor,
  isConnected,
  onNavigate,
  espIp,
}) => {
  return (
    <div className="space-y-24 pb-16">
      {/* 1. HERO SECTION - Full Bleed (Edge-to-Edge) dengan Fade Kabut Bawah (Crooked Toe Farm Style) */}
      <section className="relative w-full min-h-[680px] sm:min-h-[760px] lg:min-h-[860px] flex items-center justify-center overflow-hidden">
        {/* Full-bleed Background Image with Cinematic Ken Burns Movement */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={heroFarmImg}
            alt="Peternak Pintar Smart Poultry Farm"
            className="w-full h-full object-cover object-center animate-kenburns scale-105"
          />
          {/* Subtle natural dark tint for text contrast */}
          <div className="absolute inset-0 bg-black/25" />

          {/* Ambient Sunlight Glow Orbs (Memberikan kedalaman cahaya hangat & tidak kaku) */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D88B45]/20 rounded-full blur-3xl pointer-events-none animate-orb-1" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#55836A]/15 rounded-full blur-3xl pointer-events-none animate-orb-2" />
          
          {/* Deep Editorial Fog / Gradient Fade persis seperti Crooked Toe Farm (Memudar mulus ke warna latar #F5F5F2) */}
          <div className="absolute inset-x-0 bottom-0 h-64 sm:h-80 lg:h-[420px] bg-gradient-to-t from-[#F5F5F2] via-[#F5F5F2]/80 via-35% to-transparent pointer-events-none" />
        </div>

        {/* Hero Content (Presisi di tengah vertikal dengan Animasi Staggered yang Luwes) */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-32 sm:pb-40 -mt-8 sm:-mt-14 text-center space-y-6">
          {/* Top Motto / Scripture-style Subhead */}
          <p className="font-serif italic text-xs sm:text-sm text-white/95 tracking-wider drop-shadow-md max-w-2xl mx-auto animate-fade-up delay-100">
            "Membangun Peternakan Unggas Modern Berbasis Presisi Internet of Things & Kecerdasan Buatan"
          </p>

          {/* Main Title (Playfair Display Serif + Warm Amber Orange) */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-md animate-fade-up delay-200">
            Modern Poultry Farming <br />
            <span className="text-[#D88B45] font-serif font-bold italic inline-block hover:scale-105 transition-transform duration-300">
              Powered by Agricultural AI
            </span>
          </h1>

          {/* Editorial Subtitle */}
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow-sm animate-fade-up delay-300">
            Ekosistem closed-house cerdas berpresisi tinggi dengan pemantauan mikroklimat 24/7, otomasi pakan nirsentuh, dan analitik data sensor real-time.
          </p>

          {/* 3 Warm Orange Pill Buttons (Identik Crooked Toe Farm dengan Glow & Shimmer) */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 pt-4 animate-fade-up delay-400">
            <button
              onClick={() => onNavigate("about")}
              className="px-7 py-3.5 btn-pill-orange text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              Explore Our Farm
            </button>

            <button
              onClick={() => onNavigate("management")}
              className="px-7 py-3.5 btn-pill-orange text-xs sm:text-sm cursor-pointer whitespace-nowrap"
            >
              Farm Management
            </button>

            <button
              onClick={() => onNavigate("monitoring")}
              className="px-7 py-3.5 btn-pill-orange text-xs sm:text-sm cursor-pointer whitespace-nowrap flex items-center gap-2 group"
            >
              <Activity className="w-4 h-4 animate-pulse group-hover:rotate-12 transition-transform" />
              <span>Live Monitoring</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator Mouse Icon (Crooked Toe Farm Style) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity pointer-events-none animate-fade-up delay-600">
          <div className="w-5 h-8 rounded-full border-2 border-[#252B27]/40 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-[#252B27]/80 rounded-full animate-scroll-indicator" />
          </div>
        </div>
      </section>

      {/* Real-time Telemetry Floating Bar (Tactile Hover & Radar Beacon with Zoom-in Entrance) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 relative z-20 animate-zoom-in delay-500">
        <div className="p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E5E7E2] shadow-lg grid grid-cols-2 sm:grid-cols-4 gap-4 text-left hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group">
          <div className="border-r border-[#E5E7E2]/70 last:border-none pr-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#55836A] radar-ping" />
              <span className="text-[11px] text-[#777F79] font-medium block uppercase tracking-wider">Suhu Kandang</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold font-mono text-[#252B27] mt-0.5 block group-hover:text-[#34443B] transition-colors">
              {isConnected ? `${sensor.temperature}°C` : "--"}
            </span>
          </div>

          <div className="border-r border-[#E5E7E2]/70 last:border-none pr-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#34443B]" />
              <span className="text-[11px] text-[#777F79] font-medium block uppercase tracking-wider">Kelembapan</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold font-mono text-[#252B27] mt-0.5 block group-hover:text-[#34443B] transition-colors">
              {isConnected ? `${sensor.humidity}%` : "--"}
            </span>
          </div>

          <div className="border-r border-[#E5E7E2]/70 last:border-none pr-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D88B45]" />
              <span className="text-[11px] text-[#777F79] font-medium block uppercase tracking-wider">Gas Amonia</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold font-mono text-[#252B27] mt-0.5 block group-hover:text-[#D88B45] transition-colors">
              {isConnected ? `${sensor.gas} RAW` : "--"}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#55836A]" />
              <span className="text-[11px] text-[#777F79] font-medium block uppercase tracking-wider">Mode Sistem</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold font-mono text-[#D88B45] uppercase mt-0.5 block group-hover:scale-105 transition-transform origin-left">
              {sensor.mode}
            </span>
          </div>
        </div>
      </div>

      {/* 2. ABOUT OUR FARM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#68776A]">
              <span className="w-2 h-2 rounded-full bg-[#55836A]" />
              <span>Tentang Smart Poultry Farm</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#252B27] leading-tight">
              Dedikasi untuk Kesejahteraan Unggas & Ketahanan Pangan Presisi
            </h2>

            <p className="text-sm text-[#777F79] leading-relaxed">
              Smart Poultry Farm memadukan tradisi peternakan unggas berintegritas tinggi dengan teknologi mikrokontroler canggih. Kami mengembangkan kandang tertutup (closed-house) yang sepenuhnya melindungi ayam dari cuaca ekstrem luar, risiko predator, dan transmisi patogen biologis.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="farm-card p-5 group cursor-pointer">
                <ShieldCheck className="w-6 h-6 text-[#55836A] mb-2 group-hover:scale-115 group-hover:rotate-6 transition-all duration-300" />
                <h4 className="font-serif text-sm font-bold text-[#252B27] group-hover:text-[#55836A] transition-colors">Biosecurity Tier 1</h4>
                <p className="text-xs text-[#777F79] mt-1 leading-relaxed">
                  Prosedur sterilisasi ketat untuk menjaga populasi unggas terbebas dari ancaman patogen.
                </p>
              </div>

              <div className="farm-card p-5 group cursor-pointer">
                <Zap className="w-6 h-6 text-[#D88B45] mb-2 group-hover:scale-115 group-hover:rotate-6 transition-all duration-300" />
                <h4 className="font-serif text-sm font-bold text-[#252B27] group-hover:text-[#D88B45] transition-colors">Otomasi 24/7 Terintegrasi</h4>
                <p className="text-xs text-[#777F79] mt-1 leading-relaxed">
                  Kontrol kipas pendingin dan pompa air bekerja otomatis tanpa jeda sesuai ambang batas sensor.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigate("about")}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#34443B] hover:text-[#D88B45] uppercase tracking-wider group pt-2 cursor-pointer transition-colors"
            >
              <span>Pelajari Lebih Lanjut Profil Peternakan</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>

          <div className="relative group">
            <div className="rounded-2xl overflow-hidden border border-[#E5E7E2] shadow-sm">
              <img
                src={vetImg}
                alt="Veterinarian & Biosecurity inspection"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl border border-[#E5E7E2] shadow-lg max-w-xs hidden sm:block hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#F5F5F2] text-[#34443B]">
                  <CheckCircle2 className="w-5 h-5 text-[#55836A]" />
                </div>
                <div>
                  <h5 className="font-serif text-xs font-bold text-[#252B27]">Inspeksi Veteriner Rutin</h5>
                  <p className="text-[11px] text-[#777F79]">Memastikan nutrisi, bobot & mortalitas di bawah 1.5%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FARM MANAGEMENT */}
      <section className="bg-white py-16 border-y border-[#E5E7E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#68776A] tracking-wider uppercase">
              Operational Management
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#252B27]">
              Pengelolaan Kandang Modern Berstandar Agribisnis Global
            </h2>
            <p className="text-sm text-[#777F79] leading-relaxed">
              Lima elemen penting yang dikelola secara presisi untuk menjamin produktivitas dan kenyamanan fisiologis ayam pedaging sepanjang siklus pemeliharaan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-4 hover:border-[#34443B] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#34443B] text-white flex items-center justify-center">
                <Thermometer className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#252B27]">Manajemen Suhu & Kelembaban</h3>
              <p className="text-xs text-[#777F79] leading-relaxed">
                Sensor DHT11 memantau fluktuasi termal real-time. Ketika suhu melebihi 32°C, kipas tunnel secara otomatis aktif mendinginkan kandang.
              </p>
              <div className="text-xs font-mono font-semibold text-[#34443B]">
                Target: 24.0°C – 28.0°C | RH: 50–65%
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-4 hover:border-[#34443B] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#D88B45] text-white flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#252B27]">Manajemen Pakan Nirsentuh</h3>
              <p className="text-xs text-[#777F79] leading-relaxed">
                Sensor ultrasonik mengukur ketinggian pakan pada corong silo. Motor servo mengatur bukaan katup pakan terjadwal tanpa kontaminasi tangan manusia.
              </p>
              <div className="text-xs font-mono font-semibold text-[#D88B45]">
                Ultrasonic HC-SR04 #1 & Servo PWM
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] space-y-4 hover:border-[#34443B] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#55836A] text-white flex items-center justify-center">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#252B27]">Manajemen Hidrasi & Air Bersih</h3>
              <p className="text-xs text-[#777F79] leading-relaxed">
                Tandon air minum dilengkapi sensor ultrasonik #2 dan relay pompa air otomatis yang segera mengisi cadangan sebelum level air mencapai batas kritis.
              </p>
              <div className="text-xs font-mono font-semibold text-[#55836A]">
                Ambang Kritis: &lt; 20% Kapasitas
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="rounded-xl overflow-hidden border border-[#E5E7E2]">
              <img
                src={feedingLineImg}
                alt="Automated Feeding Line"
                className="w-full h-56 object-cover"
              />
              <div className="p-4 bg-[#F5F5F2]">
                <h4 className="font-serif text-sm font-bold text-[#252B27]">Lini Feeding Pan & Nipple Drinker</h4>
                <p className="text-xs text-[#777F79] mt-1">Akses merata 24 jam mencegah persaingan pakan dan dehidrasi pada kawanan.</p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#E5E7E2]">
              <img
                src={coopInteriorImg}
                alt="Coop Interior Closed House"
                className="w-full h-56 object-cover"
              />
              <div className="p-4 bg-[#F5F5F2]">
                <h4 className="font-serif text-sm font-bold text-[#252B27]">Ventilasi Terarah Kandang Closed House</h4>
                <p className="text-xs text-[#777F79] mt-1">Sirkulasi udara membuang amonia terakumulasi dan mempertahankan suplai oksigen.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SMART TECHNOLOGY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-xl overflow-hidden border border-[#E5E7E2] shadow-sm">
              <img
                src={iotTabletImg}
                alt="Farmer operating digital IoT tablet"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <div className="absolute bottom-4 right-4 bg-[#34443B] text-white p-3.5 rounded-lg text-xs font-mono shadow-md">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#55836A] animate-ping" />
                <span>ESP32 IP: {espIp}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#68776A]">
              <Cpu className="w-4 h-4 text-[#D88B45]" />
              <span>Smart Technology Stack</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#252B27] leading-tight">
              Arsitektur Microcontroller & Otomasi Tingkat Industri
            </h2>

            <p className="text-sm text-[#777F79] leading-relaxed">
              Seluruh sistem digerakkan oleh modul ESP32 DevKit V1 dengan firmware MicroPython yang andal. Sistem bekerja secara otonom di kandang bahkan jika koneksi internet terputus, sekaligus menyediakan API HTTP REST untuk kontrol jarak jauh.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-[#E5E7E2]">
                <div className="p-1.5 rounded bg-[#F5F5F2] text-[#34443B] font-mono text-xs font-bold">01</div>
                <div>
                  <h4 className="text-xs font-bold text-[#252B27]">Multi-Sensor Array</h4>
                  <p className="text-xs text-[#777F79]">DHT11 (suhu/lembab), MQ (gas amonia), dan Dual Ultrasonic HC-SR04 (pakan & air).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-[#E5E7E2]">
                <div className="p-1.5 rounded bg-[#F5F5F2] text-[#D88B45] font-mono text-xs font-bold">02</div>
                <div>
                  <h4 className="text-xs font-bold text-[#252B27]">Closed-Loop Actuation Relay</h4>
                  <p className="text-xs text-[#777F79]">Relay 1 menggerakkan kipas pendingin (GPIO 23), Relay 2 mengaktifkan pompa air (GPIO 22).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-[#E5E7E2]">
                <div className="p-1.5 rounded bg-[#F5F5F2] text-[#55836A] font-mono text-xs font-bold">03</div>
                <div>
                  <h4 className="text-xs font-bold text-[#252B27]">Motor Servo Katup Pakan</h4>
                  <p className="text-xs text-[#777F79]">PWM Servo di GPIO 13 dengan presisi rotasi 90°–180° untuk pemberian pakan otomatis.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate("technology")}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#34443B] hover:text-[#252B27] uppercase tracking-wider group pt-1 cursor-pointer"
            >
              <span>Pelajari Diagram Skematik & Hardware</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. LIVE IOT MONITORING PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E5E7E2] shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7E2]">
            <div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? "bg-[#55836A] animate-pulse" : "bg-[#D99A35]"}`} />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#68776A]">
                  Pratinjau Telemetri Langsung
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#252B27] mt-1">
                Kondisi Terkini Kandang Komersial #01
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#777F79] bg-[#F5F5F2] px-3 py-1.5 rounded-md border border-[#E5E7E2]">
                Gateway: {espIp}
              </span>
              <button
                onClick={() => onNavigate("monitoring")}
                className="px-4 py-2 bg-[#34443B] text-white text-xs font-semibold rounded-md hover:bg-[#252B27] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Buka Layar Kontrol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2]">
              <span className="text-[11px] font-medium text-[#777F79] block">Suhu Ruang</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold font-mono text-[#252B27]">
                  {isConnected ? sensor.temperature : "--"}
                </span>
                <span className="text-xs text-[#777F79]">°C</span>
              </div>
              <span className={`text-[10px] font-semibold mt-2 inline-block px-1.5 py-0.5 rounded ${
                sensor.temperature > 32 ? "bg-[#C65348]/15 text-[#C65348]" : "bg-[#55836A]/15 text-[#55836A]"
              }`}>
                {sensor.temperature > 32 ? "Panas (Kipas ON)" : "Optimal"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2]">
              <span className="text-[11px] font-medium text-[#777F79] block">Kelembapan</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold font-mono text-[#252B27]">
                  {isConnected ? sensor.humidity : "--"}
                </span>
                <span className="text-xs text-[#777F79]">%</span>
              </div>
              <span className="text-[10px] font-semibold mt-2 inline-block px-1.5 py-0.5 rounded bg-[#55836A]/15 text-[#55836A]">
                Target 50-65%
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2]">
              <span className="text-[11px] font-medium text-[#777F79] block">Gas Amonia</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold font-mono text-[#252B27]">
                  {isConnected ? sensor.gas : "--"}
                </span>
                <span className="text-xs text-[#777F79]">RAW</span>
              </div>
              <span className={`text-[10px] font-semibold mt-2 inline-block px-1.5 py-0.5 rounded ${
                sensor.gas > 400 ? "bg-[#C65348]/15 text-[#C65348]" : "bg-[#55836A]/15 text-[#55836A]"
              }`}>
                {sensor.gas > 400 ? "Tinggi" : "Aman (<400)"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2]">
              <span className="text-[11px] font-medium text-[#777F79] block">Kapasitas Silo Pakan</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold font-mono text-[#252B27]">
                  {isConnected ? sensor.capacity_pct : "--"}
                </span>
                <span className="text-xs text-[#777F79]">%</span>
              </div>
              <span className="text-[10px] font-semibold mt-2 inline-block px-1.5 py-0.5 rounded bg-[#D88B45]/15 text-[#D88B45]">
                Jarak: {sensor.distance} cm
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2]">
              <span className="text-[11px] font-medium text-[#777F79] block">Level Tandon Air</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold font-mono text-[#252B27]">
                  {isConnected ? sensor.water_pct : "--"}
                </span>
                <span className="text-xs text-[#777F79]">%</span>
              </div>
              <span className="text-[10px] font-semibold mt-2 inline-block px-1.5 py-0.5 rounded bg-[#55836A]/15 text-[#55836A]">
                Jarak: {sensor.water_distance} cm
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#34443B] p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
              Siap Memantau Operasional Kandang Secara Real-Time?
            </h3>
            <p className="text-sm text-[#C5CAC6] leading-relaxed">
              Buka dashboard telemetri langsung untuk memantau grafik sensor, menyalakan kipas/pompa manual, atau memicu pakan ayam seketika.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate("monitoring")}
              className="px-6 py-3.5 bg-[#D88B45] hover:bg-[#C27835] text-white text-sm font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              <span>Buka Live Monitoring Sekarang</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
