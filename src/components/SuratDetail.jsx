import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { FaArrowLeft, FaPlay, FaPause, FaInfoCircle } from "react-icons/fa";

export default function SuratDetail({ nomorSurat, onBack }) {
  const [surat, setSurat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Ambil Data Surat Detail
  useEffect(() => {
    setLoading(true);
    // Reset Audio saat ganti surat
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }

    axios
      .get(`https://equran.id/api/v2/surat/${nomorSurat}`)
      .then((res) => {
        setSurat(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [nomorSurat]);

  // Fungsi Putar Audio
  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-cyan-400">
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="animate-pulse tracking-widest">MEMUAT DATA SURAT...</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-black text-white pb-20 relative">
      {/* 1. HEADER STICKY (Nempel di Atas) */}
      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-cyan-500/30 px-6 py-4 flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span className="hidden md:inline font-mono text-sm">KEMBALI</span>
        </button>

        <div className="text-center">
          <h1 className="text-xl md:text-2xl font-bold font-serif text-white drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
            {surat.namaLatin}
          </h1>
          <p className="text-xs text-cyan-400 tracking-widest uppercase">
            {surat.arti} • {surat.jumlahAyat} AYAT
          </p>
        </div>

        {/* Tombol Audio Player */}
        <button
          onClick={toggleAudio}
          className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${isPlaying ? "bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]" : "bg-transparent text-cyan-400 border-cyan-500/50 hover:border-cyan-400"}`}
        >
          {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
        </button>

        {/* Element Audio Tersembunyi */}
        {surat.audioFull && (
          <audio
            ref={audioRef}
            src={surat.audioFull["05"]}
            onEnded={() => setIsPlaying(false)}
          />
        )}
      </div>

      {/* 2. KONTEN UTAMA */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Kotak Info Surat */}
        <div className="bg-cyan-900/10 border border-cyan-500/30 rounded-xl p-6 mb-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
          <div className="flex justify-center items-center gap-2 mb-4 text-cyan-300">
            <FaInfoCircle />
            <span className="text-sm font-bold uppercase tracking-widest">
              Deskripsi
            </span>
          </div>
          <p
            className="text-gray-300 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: surat.deskripsi }}
          ></p>

          {/* Bismillah */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <p
              className="text-3xl md:text-4xl text-white font-serif leading-loose drop-shadow-lg"
              style={{ fontFamily: "Amiri" }}
            >
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
          </div>
        </div>

        {/* 3. DAFTAR AYAT */}
        <div className="space-y-6">
          {surat.ayat.map((ayat, index) => (
            <div
              key={index}
              className="group relative bg-black/40 border border-white/5 rounded-2xl p-6 md:p-8 hover:border-cyan-500/30 transition-all duration-500 hover:bg-white/[0.02]"
            >
              {/* Nomor Ayat (Gaya Badge) */}
              <div className="absolute top-4 left-4 flex items-center justify-center w-8 h-8 rounded bg-cyan-900/30 text-cyan-400 text-xs font-bold border border-cyan-500/20 font-mono">
                {ayat.nomorAyat}
              </div>

              {/* Teks Arab */}
              <div className="text-right mb-6 pl-10">
                <p
                  className="text-3xl md:text-4xl leading-[2.5] font-serif text-white group-hover:text-cyan-50 transition-colors"
                  style={{ fontFamily: "Amiri" }}
                >
                  {ayat.teksArab}
                </p>
              </div>

              {/* Terjemahan */}
              <div className="text-left border-t border-white/5 pt-4">
                <p className="text-cyan-400 text-2xl mb-1 italic font-lg opacity-90">
                  {ayat.teksLatin}
                </p>
                <p className="text-gray-100 leading-relaxed text-xl md:text-base">
                  "{ayat.teksIndonesia}"
                </p>
              </div>

              {/* Hover Effect Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
