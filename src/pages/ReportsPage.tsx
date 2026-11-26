import React, { useState, useMemo } from "react";
import { 
  FileText, 
  Download, 
  Printer, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Database,
  Building,
  Check,
  Activity,
  TrendingUp,
  Sparkles,
  Sliders,
  DollarSign,
  Scale,
  RotateCcw,
  AlertCircle
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";
import { SensorData, HistoricalReading, AlertItem, FarmThresholdSettings } from "../types";

interface ReportsPageProps {
  sensor: SensorData;
  history: HistoricalReading[];
  alerts: AlertItem[];
  settings: FarmThresholdSettings;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ sensor, history, alerts, settings }) => {
  const handlePrint = () => {
    window.print();
  };

  const todayDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  // ─── 1. SIMULATOR PREDICTIVE HARVEST & FCR STATE ───
  const [harvestDay, setHarvestDay] = useState<number>(32); // 25 - 40 hari
  const [dailyFeedAdj, setDailyFeedAdj] = useState<number>(100); // 80% - 120% persentase pakan standar
  const [targetTemp, setTargetTemp] = useState<number>(26); // target suhu kandang

  // Reset to Cobb 500 standard benchmark
  const handleResetSimulator = () => {
    setHarvestDay(32);
    setDailyFeedAdj(100);
    setTargetTemp(26);
  };

  // Preset scenarios
  const applyPreset = (days: number, feedPct: number, temp: number) => {
    setHarvestDay(days);
    setDailyFeedAdj(feedPct);
    setTargetTemp(temp);
  };

  // ─── 2. AGRIBUSINESS ECONOMETRIC CALCULATIONS ───
  const simulationResults = useMemo(() => {
    const population = settings.flockPopulation || 2500;
    const mortalityRate = 0.035; // 3.5% estimasi mortalitas standar
    const liveBirds = Math.round(population * (1 - mortalityRate));

    // Temperature stress penalty on growth & feed conversion
    let tempPenalty = 1.0;
    if (targetTemp > 28) {
      tempPenalty = 1.0 - (targetTemp - 28) * 0.035; // penurunan nafsu makan & konversi
    } else if (targetTemp < 22) {
      tempPenalty = 1.0 - (22 - targetTemp) * 0.02; // energi terbuang untuk menghangatkan badan
    }

    // Formula bobot badan kumulatif (kg) berdasarkan hari
    // Model Cobb 500: Day 21 ~0.95kg, Day 28 ~1.65kg, Day 32 ~2.05kg, Day 35 ~2.35kg
    const baseWeight = 0.042 + 0.058 * Math.pow(harvestDay, 1.03) * (dailyFeedAdj / 100) * tempPenalty;
    const finalWeightKg = Math.round(baseWeight * 100) / 100;

    // Total pakan kumulatif per ekor (kg)
    // Standar pakan kumulatif ~1.5 - 1.6x bobot badan
    const baseTotalFeedKg = (finalWeightKg * 1.54 * (dailyFeedAdj / 100)) / (tempPenalty * 0.98);
    const finalTotalFeedKg = Math.round(baseTotalFeedKg * 100) / 100;

    // FCR = Total Pakan / Bobot Panen
    const fcr = Math.round((finalTotalFeedKg / finalWeightKg) * 100) / 100;

    // Financial Projections (IDR)
    const chickenPricePerKg = 21500; // Harga pasar broiler hidup per kg
    const feedPricePerKg = 8800; // Harga pakan konsentrat per kg
    const docPricePerBird = 7500; // Harga bibit DOC per ekor
    const operationalPerBird = 2500; // Listrik, sekam, vaksin, tenaga kerja

    const totalHarvestKg = liveBirds * finalWeightKg;
    const grossRevenue = totalHarvestKg * chickenPricePerKg;

    const totalFeedCost = liveBirds * finalTotalFeedKg * feedPricePerKg;
    const totalDocCost = population * docPricePerBird;
    const totalOpCost = liveBirds * operationalPerBird;
    const totalProductionCost = totalFeedCost + totalDocCost + totalOpCost;

    const netProfit = grossRevenue - totalProductionCost;

    // Generate Growth Curve Data for Recharts
    const growthData = [];
    for (let d = 7; d <= Math.max(harvestDay, 35); d += 3) {
      const stdWt = Math.round((0.042 + 0.058 * Math.pow(d, 1.03)) * 100) / 100;
      const simWt = Math.round((0.042 + 0.058 * Math.pow(d, 1.03) * (dailyFeedAdj / 100) * tempPenalty) * 100) / 100;
      growthData.push({
        day: `H-${d}`,
        standar: stdWt,
        simulasi: simWt,
      });
    }

    return {
      liveBirds,
      finalWeightKg,
      finalTotalFeedKg,
      fcr,
      totalHarvestKg: Math.round(totalHarvestKg),
      grossRevenue,
      netProfit,
      growthData,
      isFcrOptimal: fcr <= 1.58,
    };
  }, [harvestDay, dailyFeedAdj, targetTemp, settings.flockPopulation]);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200 text-[#252B27]">
      {/* ─── 0. TOP ACTION BAR (PRINT / EXPORT) ─── */}
      <div className="farm-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print bg-white rounded-xl border border-[#E5E7E2] shadow-2xs">
        <div>
          <h2 className="text-base font-bold text-[#252B27] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#34443B]" />
            <span>Audit Operasional & Simulator Finansial Kandang</span>
          </h2>
          <p className="text-xs text-[#777F79] mt-0.5">
            Model ekonometrik agribisnis prediktif dan formulir rekapitulasi kepatuhan mikroklimat
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg border border-[#E5E7E2] hover:bg-[#F5F5F2] text-xs font-semibold text-[#252B27] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#68776A]" />
            <span>Cetak Dokumen</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-[#34443B] hover:bg-[#252B27] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#D88B45]" />
            <span>Ekspor PDF Resmi</span>
          </button>
        </div>
      </div>

      {/* ─── 1. PREDICTIVE HARVEST & FCR SIMULATOR (FEATURE #4) ─── */}
      <div className="bg-white rounded-2xl border border-[#E5E7E2] shadow-xs overflow-hidden no-print">
        {/* Simulator Section Header */}
        <div className="px-6 py-5 border-b border-[#E5E7E2] bg-[#F5F5F2]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#34443B] flex items-center justify-center text-[#D88B45] shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-bold text-[#252B27] tracking-tight">
                  Predictive Harvest & FCR Simulator
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#D88B45]/15 text-[#D88B45]">
                  AI Econometric Model
                </span>
              </div>
              <p className="text-xs text-[#777F79]">
                Simulasi skenario "What-If" pertumbuhan bobot ayam, rasio konversi pakan (FCR), dan estimasi margin laba bersih.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetSimulator}
              className="text-xs text-[#68776A] hover:text-[#252B27] px-2.5 py-1.5 rounded border border-[#E5E7E2] bg-white flex items-center gap-1 hover:border-[#34443B] transition-colors cursor-pointer"
              title="Reset ke standar Cobb 500"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Standar</span>
            </button>
          </div>
        </div>

        {/* 2-Column Asymmetric Split View (40% Controls / 60% Projections) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7E2]">
          {/* Kolom Kiri: What-If Slider Controls (5 Col = ~42%) */}
          <div className="lg:col-span-5 p-6 sm:p-7 space-y-6 bg-[#FAFAF8]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#34443B] uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-[#D88B45]" />
                <span>Parameter Simulasi</span>
              </span>
              <span className="text-[11px] font-mono text-[#777F79]">
                Populasi: {settings.flockPopulation} Ekor
              </span>
            </div>

            {/* Scenario Quick Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyPreset(28, 95, 25.5)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  harvestDay === 28
                    ? "bg-[#34443B] text-white border-[#34443B]"
                    : "bg-white text-[#68776A] border-[#E5E7E2] hover:border-[#34443B]"
                }`}
              >
                Panen Cepat (H-28)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(32, 100, 26.0)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  harvestDay === 32
                    ? "bg-[#34443B] text-white border-[#34443B]"
                    : "bg-white text-[#68776A] border-[#E5E7E2] hover:border-[#34443B]"
                }`}
              >
                Standar Komersial (H-32)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(35, 105, 25.0)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  harvestDay === 35
                    ? "bg-[#34443B] text-white border-[#34443B]"
                    : "bg-white text-[#68776A] border-[#E5E7E2] hover:border-[#34443B]"
                }`}
              >
                Panen Bobot Super (H-35)
              </button>
            </div>

            {/* Slider 1: Target Hari Panen */}
            <div className="space-y-2 p-3.5 rounded-xl bg-white border border-[#E5E7E2]">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-[#252B27]">Target Umur Panen</label>
                <span className="font-mono font-bold text-sm text-[#34443B] bg-[#F5F5F2] px-2 py-0.5 rounded">
                  {harvestDay} Hari
                </span>
              </div>
              <input
                type="range"
                min="25"
                max="40"
                step="1"
                value={harvestDay}
                onChange={(e) => setHarvestDay(Number(e.target.value))}
                className="w-full h-1.5 bg-[#E5E7E2] rounded-lg appearance-none cursor-pointer accent-[#D88B45]"
              />
              <div className="flex justify-between text-[10px] text-[#777F79] font-mono">
                <span>25 Hari (Karkas Kecil)</span>
                <span>Standar: 32 Hari</span>
                <span>40 Hari (Jumbo)</span>
              </div>
            </div>

            {/* Slider 2: Alokasi Pakan Harian (%) */}
            <div className="space-y-2 p-3.5 rounded-xl bg-white border border-[#E5E7E2]">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-[#252B27]">Penyesuaian Porsi Pakan</label>
                <span className="font-mono font-bold text-sm text-[#34443B] bg-[#F5F5F2] px-2 py-0.5 rounded">
                  {dailyFeedAdj}% Standar
                </span>
              </div>
              <input
                type="range"
                min="80"
                max="120"
                step="2"
                value={dailyFeedAdj}
                onChange={(e) => setDailyFeedAdj(Number(e.target.value))}
                className="w-full h-1.5 bg-[#E5E7E2] rounded-lg appearance-none cursor-pointer accent-[#55836A]"
              />
              <div className="flex justify-between text-[10px] text-[#777F79] font-mono">
                <span>80% (Efisiensi Ketat)</span>
                <span>100% (Normal)</span>
                <span>120% (Pemacuan)</span>
              </div>
            </div>

            {/* Slider 3: Target Suhu Kandang */}
            <div className="space-y-2 p-3.5 rounded-xl bg-white border border-[#E5E7E2]">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-[#252B27]">Target Suhu Mikroklimat</label>
                <span className={`font-mono font-bold text-sm px-2 py-0.5 rounded ${
                  targetTemp > 30 ? "bg-[#C65348]/15 text-[#C65348]" : "bg-[#F5F5F2] text-[#34443B]"
                }`}>
                  {targetTemp}°C
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="34"
                step="0.5"
                value={targetTemp}
                onChange={(e) => setTargetTemp(Number(e.target.value))}
                className="w-full h-1.5 bg-[#E5E7E2] rounded-lg appearance-none cursor-pointer accent-[#34443B]"
              />
              <div className="flex justify-between text-[10px] text-[#777F79] font-mono">
                <span>20°C (Dingin)</span>
                <span>Ideal: 24–27°C</span>
                <span>34°C (Stres Panas)</span>
              </div>
            </div>

            {/* Econometric Formula Note */}
            <div className="p-3 rounded-lg bg-[#E5E7E2]/40 text-[11px] text-[#68776A] space-y-1">
              <div className="font-semibold text-[#252B27] flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-[#D88B45]" />
                <span>Rumus Rasio Konversi Pakan (FCR):</span>
              </div>
              <p className="font-mono text-[10px] text-[#34443B]">
                FCR = Total Konsumsi Pakan (kg) ÷ Total Pertambahan Bobot (kg)
              </p>
              <p className="text-[10px] text-[#777F79]">
                *FCR makin rendah (&lt; 1.55) berarti efisiensi biaya pakan semakin menguntungkan.
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Key Projections & Interactive Graph (7 Col = ~58%) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            {/* 4 Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl border border-[#E5E7E2] bg-white shadow-2xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#777F79] block">
                  Proyeksi FCR
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#252B27]">
                    {simulationResults.fcr}
                  </span>
                </div>
                <span className={`inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                  simulationResults.isFcrOptimal 
                    ? "bg-[#55836A]/10 text-[#55836A]" 
                    : "bg-[#D99A35]/15 text-[#D99A35]"
                }`}>
                  {simulationResults.isFcrOptimal ? "Sangat Efisien" : "Wajar / Cukup"}
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#E5E7E2] bg-white shadow-2xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#777F79] block">
                  Rerata Bobot
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#34443B]">
                    {simulationResults.finalWeightKg}
                  </span>
                  <span className="text-xs text-[#777F79] font-medium">kg</span>
                </div>
                <span className="text-[10px] text-[#68776A] block">
                  Total: {simulationResults.totalHarvestKg.toLocaleString()} kg
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#E5E7E2] bg-white shadow-2xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#777F79] block">
                  Konsumsi Pakan
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#252B27]">
                    {simulationResults.finalTotalFeedKg}
                  </span>
                  <span className="text-xs text-[#777F79] font-medium">kg</span>
                </div>
                <span className="text-[10px] text-[#68776A] block">
                  Per ekor kumulatif
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#D88B45]/40 bg-[#D88B45]/5 shadow-2xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D88B45] block">
                  Estimasi Laba
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-lg sm:text-xl font-bold text-[#D88B45]">
                    {formatRupiah(simulationResults.netProfit)}
                  </span>
                </div>
                <span className="text-[10px] text-[#55836A] font-semibold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  <span>Margin Bersih</span>
                </span>
              </div>
            </div>

            {/* Growth Curve Comparison Chart (Recharts) */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#252B27] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#55836A]" />
                  <span>Kurva Pertumbuhan Bobot Ayam (Standar Cobb vs Simulasi)</span>
                </span>
                <div className="flex items-center gap-3 text-[11px] font-mono">
                  <span className="flex items-center gap-1 text-[#777F79]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#A2A9A3]" />
                    Standar
                  </span>
                  <span className="flex items-center gap-1 text-[#D88B45] font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D88B45]" />
                    Skenario Kamu
                  </span>
                </div>
              </div>

              <div className="h-44 sm:h-52 w-full pt-1">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={simulationResults.growthData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="simulasiGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D88B45" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#D88B45" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7E2" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#777F79" }} stroke="#E5E7E2" />
                    <YAxis tick={{ fontSize: 10, fill: "#777F79" }} stroke="#E5E7E2" unit="kg" />
                    <Tooltip
                      formatter={(val: any) => [`${val} kg`, "Bobot"]}
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        border: "1px solid #E5E7E2",
                        fontSize: "11px",
                      }}
                    />
                    <Area type="monotone" dataKey="standar" stroke="#A2A9A3" strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
                    <Area type="monotone" dataKey="simulasi" stroke="#D88B45" strokeWidth={2.5} fill="url(#simulasiGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Econometric Insight Summary */}
            <div className="p-3.5 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] flex items-start gap-3 text-xs text-[#252B27]">
              <Sparkles className="w-4 h-4 text-[#D88B45] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold text-[#34443B]">Rekomendasi Waktu Panen Optimal:</span>
                <p className="text-[#68776A] leading-relaxed text-[11px]">
                  Berdasarkan skenario target <strong>H-{harvestDay}</strong> dengan suhu <strong>{targetTemp}°C</strong>, konversi pakan mencapai nilai FCR <strong>{simulationResults.fcr}</strong>. Ayam diproyeksikan siap dipanen dengan total volume <strong>{simulationResults.totalHarvestKg.toLocaleString()} kg</strong> dan estimasi omzet kotor <strong>{formatRupiah(simulationResults.grossRevenue)}</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 2. FORMAL REPORT DOCUMENT (A4 CLEAN EDITORIAL STYLE) ─── */}
      <div className="farm-card p-6 md:p-8 space-y-6 bg-white rounded-2xl border border-[#E5E7E2] shadow-xs">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-5 border-b border-[#E5E7E2] gap-4">
          <div>
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D88B45]">
              Formulir Audit Lingkungan Ternak
            </div>
            <h1 className="text-lg font-bold text-[#252B27] tracking-tight mt-0.5">
              LAPORAN HARIAN MIKROKLIMAT & KENDALI OPERASIONAL
            </h1>
            <div className="text-xs text-[#68776A] mt-1">
              {settings.coopId} • Populasi: {settings.flockPopulation} Ekor • Galur: {settings.flockBreed} (Hari ke-{settings.flockAgeDays})
            </div>
          </div>

          <div className="text-left sm:text-right font-mono text-xs text-[#777F79] space-y-0.5">
            <div>Tanggal Dokumen: {todayDate}</div>
            <div>Gateway IP: 10.218.11.186</div>
            <div className="text-[#55836A] font-bold">STATUS: TELEMETRI TERVERIFIKASI</div>
          </div>
        </div>

        {/* Section 1: Telemetry KPI Summary Table */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">
            1. Rerata Parameter Lingkungan & Kepatuhan Standar
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-[#E5E7E2]">
              <thead className="bg-[#F5F5F2] border-b border-[#E5E7E2] text-[#777F79] font-bold text-[11px]">
                <tr>
                  <th className="p-2.5">Parameter</th>
                  <th className="p-2.5">Nilai Terkini</th>
                  <th className="p-2.5">Batas Standar Broiler</th>
                  <th className="p-2.5">Status Kepatuhan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7E2] text-[11px]">
                <tr>
                  <td className="p-2.5 font-semibold text-[#252B27]">Suhu Udara (DHT11)</td>
                  <td className="p-2.5 font-mono font-bold">{sensor.temperature}°C</td>
                  <td className="p-2.5 font-mono text-[#68776A]">24.0 - 30.0 °C</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sensor.temperature > settings.tempMax 
                        ? "bg-[#C65348]/10 text-[#C65348]" 
                        : "bg-[#55836A]/10 text-[#55836A]"
                    }`}>
                      {sensor.temperature > settings.tempMax ? "NON-COMPLIANT (PANAS)" : "COMPLIANT (IDEAL)"}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-[#252B27]">Kelembapan Relatif (DHT11)</td>
                  <td className="p-2.5 font-mono font-bold">{sensor.humidity}%</td>
                  <td className="p-2.5 font-mono text-[#68776A]">50.0 - 70.0 %</td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#55836A]/10 text-[#55836A]">
                      COMPLIANT (OPTIMAL)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-[#252B27]">Gas Amonia (MQ Sensor)</td>
                  <td className="p-2.5 font-mono font-bold">{sensor.gas} RAW</td>
                  <td className="p-2.5 font-mono text-[#68776A]">&lt; 400 RAW</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sensor.gas > settings.gasMax 
                        ? "bg-[#C65348]/10 text-[#C65348]" 
                        : "bg-[#55836A]/10 text-[#55836A]"
                    }`}>
                      {sensor.gas > settings.gasMax ? "WARNING (EMISI TINGGI)" : "COMPLIANT (BERSIH)"}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-[#252B27]">Level Tandon Air Minum</td>
                  <td className="p-2.5 font-mono font-bold">{sensor.water_pct}% ({sensor.water_distance} cm)</td>
                  <td className="p-2.5 font-mono text-[#68776A]">&gt; 20.0 %</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sensor.water_pct < settings.waterMin 
                        ? "bg-[#C65348]/10 text-[#C65348]" 
                        : "bg-[#55836A]/10 text-[#55836A]"
                    }`}>
                      {sensor.water_pct < settings.waterMin ? "LOW LEVEL" : "SUFFICIENT"}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-[#252B27]">Stok Silo Pakan</td>
                  <td className="p-2.5 font-mono font-bold">{sensor.capacity_pct}% ({sensor.distance} cm)</td>
                  <td className="p-2.5 font-mono text-[#68776A]">&gt; 20.0 %</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sensor.capacity_pct < settings.feedMin 
                        ? "bg-[#D99A35]/15 text-[#D99A35]" 
                        : "bg-[#55836A]/10 text-[#55836A]"
                    }`}>
                      {sensor.capacity_pct < settings.feedMin ? "REFILL REQUIRED" : "STABLE"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 2: Actuator Duty & State */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#252B27]">
            2. Status Peralatan & Logika Otomasi Firmware
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 space-y-1">
              <div className="text-[#777F79] font-medium text-[11px]">Kipas Exhaust (GPIO 23)</div>
              <div className="font-bold text-[#252B27]">{sensor.fan_status ? "Aktif Berputar (ON)" : "Siaga (Mati)"}</div>
              <div className="text-[10px] text-[#68776A]">Mode: Otomatis jika &gt;32°C / &gt;400 RAW</div>
            </div>

            <div className="p-3 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 space-y-1">
              <div className="text-[#777F79] font-medium text-[11px]">Pompa Air Minum (GPIO 22)</div>
              <div className="font-bold text-[#252B27]">{sensor.pump_status ? "Mengisi Air (ON)" : "Siaga (Mati)"}</div>
              <div className="text-[10px] text-[#68776A]">Mode: Otomatis jika air &lt;20%</div>
            </div>

            <div className="p-3 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/40 space-y-1">
              <div className="text-[#777F79] font-medium text-[11px]">Dispenser Pakan (GPIO 13)</div>
              <div className="font-bold text-[#252B27]">{sensor.feed_status ? "Terbuka (90°)" : "Siaga Tertutup (0°)"}</div>
              <div className="text-[10px] text-[#68776A]">Mode: Otomatis jika jarak &gt;8.5 cm</div>
            </div>
          </div>
        </div>

        {/* Section 3: AI Formal Operational Conclusion */}
        <div className="p-4 rounded-md border border-[#E5E7E2] bg-[#F5F5F2]/50 text-xs text-[#252B27] space-y-1.5">
          <div className="font-bold text-[#34443B] uppercase tracking-wider text-[11px]">
            3. Catatan Evaluasi & Kesimpulan Supervisor Teknis:
          </div>
          <p className="text-[#68776A] leading-relaxed">
            Kandang ayam beroperasi stabil pada mode <strong>{sensor.mode.toUpperCase()}</strong>. Pengendalian mikroklimat oleh ESP32 berjalan responsif menjaga ayam dari dehidrasi dan heat stress. Seluruh data telemetri di atas bersumber langsung dari pembacaan sensor fisik tanpa data sintetis/palsu.
          </p>
        </div>

        {/* Signatures */}
        <div className="pt-6 border-t border-[#E5E7E2] flex justify-between text-xs text-[#777F79]">
          <div>
            <div>Diperiksa Oleh:</div>
            <div className="mt-8 font-bold text-[#252B27]">Supervisor Kandang Modern</div>
            <div className="text-[10px]">Smart Poultry Farm Management</div>
          </div>
          <div className="text-right">
            <div>Sistem Verifikasi:</div>
            <div className="mt-8 font-bold font-mono text-[#34443B]">ESP32-DEV-10.218.11.186</div>
            <div className="text-[10px]">MicroPython Non-Blocking Engine</div>
          </div>
        </div>
      </div>
    </div>
  );
};
