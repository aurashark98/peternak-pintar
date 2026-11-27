import React from "react";
import { 
  ShieldCheck, 
  HeartHandshake, 
  Leaf, 
  ArrowRight
} from "lucide-react";
import { NavMenu } from "../types";
import vetImg from "../assets/images/biosecurity-vet.jpg";

interface AboutFarmPageProps {
  onNavigate: (menu: NavMenu) => void;
}

export const AboutFarmPage: React.FC<AboutFarmPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#68776A]">
          <span className="w-2 h-2 rounded-full bg-[#55836A]" />
          <span>Profil & Filosofi Peternakan</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#252B27] leading-tight">
          Menata Masa Depan Agribisnis Unggas Melalui Standar Presisi Tinggi
        </h1>
        <p className="text-base text-[#777F79] leading-relaxed">
          Smart Poultry Farm didirikan dengan visi mentransformasi peternakan unggas tradisional menjadi ekosistem agribisnis closed-house modern berbasis sains, biosecurity berstandar internasional, dan teknologi telemetri nirsentuh.
        </p>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-[#E5E7E2] shadow-sm">
        <img
          src={vetImg}
          alt="Biosecurity and Veterinary Care"
          className="w-full h-[450px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#252B27]/85 via-transparent to-transparent flex items-end p-8">
          <div className="text-white max-w-2xl">
            <span className="text-xs uppercase tracking-wider text-[#D88B45] font-semibold block mb-1">
              Kesejahteraan Hewan & Biosecurity
            </span>
            <h3 className="font-serif text-2xl font-bold">
              Inspeksi Kesehatan Kawanan Secara Holistik & Bebas Stres
            </h3>
            <p className="text-xs text-[#C5CAC6] mt-2 leading-relaxed">
              Setiap batch ayam pedaging dibesarkan dalam lingkungan beriklim terkendali tanpa paparan polutan luar, menghasilkan daging ayam sehat, higienis, dan bernutrisi tinggi.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 rounded-xl bg-white border border-[#E5E7E2] space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#55836A]/15 text-[#55836A] flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#252B27]">Biosecurity 3-Zona</h3>
          <p className="text-xs text-[#777F79] leading-relaxed">
            Pemisahan ketat Zona Merah (luar), Zona Kuning (dekontaminasi & APD lengkap), dan Zona Hijau (kandang steril) untuk memutus total siklus penularan penyakit.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#E5E7E2] space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#D88B45]/15 text-[#D88B45] flex items-center justify-center font-bold">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#252B27]">Kesejahteraan Hewan (Five Freedoms)</h3>
          <p className="text-xs text-[#777F79] leading-relaxed">
            Bebas dari rasa lapar dan haus (pakan ad-libitum nirsentuh), bebas dari ketidaknyamanan termal (kipas tunnel otomatis), serta bebas dari penyakit dan rasa sakit.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#E5E7E2] space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#34443B]/15 text-[#34443B] flex items-center justify-center font-bold">
            <Leaf className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#252B27]">Keberlanjutan & Zero Waste</h3>
          <p className="text-xs text-[#777F79] leading-relaxed">
            Pengendalian gas amonia dan kelembaban sekam menjaga kotoran tetap kering, siap diproses menjadi pupuk organik bermutu tinggi tanpa mencemari tanah sekitar.
          </p>
        </div>
      </div>

      <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E5E7E2] space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#252B27]">
            Mengapa Sistem Closed-House Sangat Unggul?
          </h2>
          <p className="text-xs text-[#777F79]">
            Perbandingan komprehensif antara kandang terbuka tradisional dengan kandang tertutup modern Smart Poultry Farm.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[#E5E7E2]">
            <thead className="bg-[#F5F5F2] text-[#252B27] font-serif uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3.5 border-b border-[#E5E7E2]">Parameter Operasional</th>
                <th className="p-3.5 border-b border-[#E5E7E2] text-[#55836A]">Smart Closed-House (SPF)</th>
                <th className="p-3.5 border-b border-[#E5E7E2] text-[#777F79]">Kandang Terbuka Konvensional</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7E2] text-[#252B27]">
              <tr>
                <td className="p-3.5 font-semibold">Kontrol Mikroklimat</td>
                <td className="p-3.5 font-mono text-[#55836A] font-medium">Otomatis presisi (Kipas & Pompa Sensorik)</td>
                <td className="p-3.5 text-[#777F79]">Bergantung 100% pada angin & cuaca luar</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Feed Conversion Ratio (FCR)</td>
                <td className="p-3.5 font-mono text-[#55836A] font-medium">1.45 – 1.55 (Sangat Efisien)</td>
                <td className="p-3.5 text-[#777F79]">1.70 – 1.95 (Boros pakan akibat stres suhu)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Tingkat Mortalitas</td>
                <td className="p-3.5 font-mono text-[#55836A] font-medium">&lt; 1.5%</td>
                <td className="p-3.5 text-[#777F79]">5.0% – 12.0% (Rentan wabah & panas)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Penyebaran Amonia</td>
                <td className="p-3.5 font-mono text-[#55836A] font-medium">Disedot keluar tunnel & difilter</td>
                <td className="p-3.5 text-[#777F79]">Mengendap di lantai, merusak saluran nafas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between p-8 rounded-xl bg-[#F5F5F2] border border-[#E5E7E2] gap-4">
        <div>
          <h4 className="font-serif text-lg font-bold text-[#252B27]">Ingin Mempelajari Cara Pengelolaan Operasionalnya?</h4>
          <p className="text-xs text-[#777F79] mt-1">Pelajari 5 pilar sistem pengelolaan mikroklimat, pakan, dan air.</p>
        </div>
        <button
          onClick={() => onNavigate("management")}
          className="px-6 py-3 bg-[#34443B] text-white text-xs font-semibold rounded-lg hover:bg-[#252B27] flex items-center gap-2 cursor-pointer"
        >
          <span>Buka Farm Management</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
