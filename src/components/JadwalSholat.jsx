import { useState, useEffect } from "react";
import axios from "axios";
import { FaMosque, FaSearch, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function JadwalSholat() {
  const [kota, setKota] = useState("Jakarta");
  const [jadwal, setJadwal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inputKota, setInputKota] = useState("");

  const fetchJadwal = async (city) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Indonesia&method=20`,
      );
      setJadwal(res.data.data.timings);
      setKota(city);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Kota tidak ditemukan atau masalah koneksi.");
    }
  };

  useEffect(() => {
    fetchJadwal("Jakarta");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputKota) fetchJadwal(inputKota);
  };

  const dataWaktu = [
    { label: "Imsak", key: "Imsak" },
    { label: "Subuh", key: "Fajr" },
    { label: "Dzuhur", key: "Dhuhr" },
    { label: "Ashar", key: "Asr" },
    { label: "Maghrib", key: "Maghrib" },
    { label: "Isya", key: "Isha" },
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-32 min-h-screen text-center">
      {/* Header */}
      <h2 className="text-4xl font-bold text-white mb-8 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
        Jadwal <span className="text-cyan-400">Sholat</span>
      </h2>

      {/* Input Pencarian Kota */}
      <form
        onSubmit={handleSearch}
        className="max-w-md mx-auto mb-12 relative group"
      >
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          {/* Icon Map Marker yang Benar */}
          <FaMapMarkerAlt className="text-cyan-400 animate-bounce" />
        </div>
        <input
          type="text"
          placeholder="Cari Kota (misal: Bandung)..."
          className="w-full bg-black/50 border border-cyan-500/30 text-white rounded-full py-3 pl-12 pr-12 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all backdrop-blur-md"
          value={inputKota}
          onChange={(e) => setInputKota(e.target.value)}
        />
        <button
          type="submit"
          className="absolute inset-y-0 right-2 bg-cyan-500/20 hover:bg-cyan-400 hover:text-black text-cyan-400 rounded-full w-10 h-10 flex items-center justify-center transition-all my-1"
        >
          <FaSearch />
        </button>
      </form>

      {/* Tampilan Jadwal */}
      {loading ? (
        <div className="text-cyan-400 animate-pulse text-xl">
          Menyinkronkan Waktu Satelit...
        </div>
      ) : (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-[0_0_30px_rgba(34,211,238,0.1)]">
          <div className="flex items-center justify-center gap-2 mb-8 text-gray-400">
            <FaMosque className="text-cyan-400" />
            <span>
              Wilayah:{" "}
              <span className="text-white font-bold capitalize text-xl">
                {kota}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {dataWaktu.map((item) => (
              <div
                key={item.key}
                className="group relative bg-black/60 border border-white/10 p-6 rounded-2xl hover:border-cyan-400 hover:bg-cyan-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              >
                <div className="flex flex-col items-center">
                  <span className="text-gray-400 text-sm mb-2 uppercase tracking-widest">
                    {item.label}
                  </span>
                  <span
                    className="text-3xl font-black text-white group-hover:text-cyan-400 transition-colors font-mono"
                    style={{ fontFamily: "Rajdhani" }}
                  >
                    {jadwal[item.key]}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-xs text-gray-500 flex items-center justify-center gap-1">
            <FaClock /> Waktu disesuaikan dengan Kemenag RI (Method 20)
          </div>
        </div>
      )}
    </section>
  );
}
