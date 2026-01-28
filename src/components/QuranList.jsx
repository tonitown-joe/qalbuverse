import { useState, useEffect } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa"; // Import Icon Search

export default function QuranList({ bukaSurat }) {
  const [surat, setSurat] = useState([]);
  const [cari, setCari] = useState(""); // 1. State untuk menyimpan ketikan user

  useEffect(() => {
    axios.get("https://equran.id/api/v2/surat")
      .then((res) => setSurat(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  // 2. Logic Filter: Hanya tampilkan surat yang namanya cocok dengan ketikan user
  const filterSurat = surat.filter((item) => 
    item.namaLatin.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    // 3. MENURUNKAN POSISI: Ubah py-20 jadi py-32 atau tambah mt-20
    <section className="px-6 py-32 md:py-40 max-w-7xl mx-auto min-h-screen" id="list-surat">
      
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Daftar <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">Surat</span>
        </h2>

        {/* 4. KOLOM SEARCH BARU (Gaya Cyber) */}
        <div className="relative max-w-md mx-auto group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <FaSearch className="text-gray-400 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <input 
                type="text" 
                placeholder="Cari surat (contoh: Yasin)..." 
                className="w-full bg-black/50 border border-white/20 text-white text-lg rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] focus:shadow-[0_0_20px_rgba(34,211,238,0.3)] backdrop-blur-sm placeholder-gray-500"
                value={cari}
                onChange={(e) => setCari(e.target.value)} // Update state saat ngetik
            />
        </div>
      </div>

      {/* Grid Surat */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filterSurat.length > 0 ? (
            filterSurat.map((item) => (
            <div 
                key={item.nomor}
                onClick={() => bukaSurat(item.nomor)} 
                className="group relative bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2 cursor-pointer hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
            >
                <div className="absolute top-4 right-4 text-xs font-bold text-gray-500 border border-gray-700 px-2 py-1 rounded group-hover:text-cyan-400 group-hover:border-cyan-400 transition-colors">
                    {item.nomor}
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-cyan-500/10 text-cyan-400 rounded-full group-hover:bg-cyan-400 group-hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                        <span className="font-serif text-xl">۞</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                            {item.namaLatin}
                        </h3>
                        <p className="text-sm text-gray-400">{item.arti}</p>
                    </div>
                </div>
                <div className="mt-6 flex justify-between items-end border-t border-white/5 pt-4">
                    <span className="text-xs text-gray-500 group-hover:text-gray-300">{item.jumlahAyat} AYAT • {item.tempatTurun}</span>
                    <span className="font-bold text-2xl text-white group-hover:text-cyan-200 transition-colors" style={{ fontFamily: 'Amiri' }}>
                        {item.nama}
                    </span>
                </div>
            </div>
            ))
        ) : (
            // Tampilan jika surat tidak ditemukan
            <div className="col-span-full text-center py-10 text-gray-500 animate-pulse">
                Surat "{cari}" tidak ditemukan di alam semesta ini...
            </div>
        )}
      </div>
    </section>
  );
}