import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import GeometricCore from "./components/GeometricCore";
import Features from "./components/Features";
import QuranList from "./components/QuranList";
import SuratDetail from "./components/SuratDetail";
import Auth from "./components/Auth";
import DoaList from "./components/DoaList";
import HadithList from "./components/HadithList";
import JadwalSholat from "./components/JadwalSholat";
import Footer from "./components/Footer";
import { FaQuran, FaArrowDown, FaUserCircle } from "react-icons/fa";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Typewriter from "./components/Typewriter";

export default function App() {
  const [halaman, setHalaman] = useState("home");
  const [suratPilihan, setSuratPilihan] = useState(null);

  const bukaSurat = (nomor) => {
    setSuratPilihan(nomor);
    setHalaman("detail-surat");
  };
  const keHome = () => {
    setHalaman("home");
    setSuratPilihan(null);
  };

  const kalimatHero = [
    "Satu aplikasi untuk Al-Qur'an, Hadits, dan Doa Harian dengan pengalaman visual 3D yang imersif.",
    "Baca, dengarkan dan resapi Al-Quran dengan terjemahan Indonesia yang dibacakan oleh salah satu qori terbaik di dunia.",
  ];

  return (
    <div className="relative w-full bg-black">
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <pointLight
            position={[-10, -10, -10]}
            color="#00f3ff"
            intensity={5}
          />
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
          <GeometricCore />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />

          <EffectComposer>
            <Bloom
              mipmapBlur // Membuat pendaran cahaya jadi halus (soft)
              intensity={2.0} // Kekuatan cahaya (Semakin tinggi semakin silau)
              luminanceThreshold={0} // Ambang batas cahaya yg kena efek (0 = semua kena)
              radius={0.7} // Seberapa luas sebaran cahayanya
            />
          </EffectComposer>
        </Canvas>
      </div>

      <main className="relative z-10 min-h-screen">
        {halaman !== "auth" && halaman !== "detail-surat" && (
          <nav className="flex justify-between items-center p-6 md:px-16 absolute top-0 w-full z-50">
            <div
              onClick={keHome}
              className="flex items-center gap-2 text-white cursor-pointer group"
            >
              <FaQuran className="text-cyan-400 text-2xl group-hover:rotate-180 transition-transform duration-700" />
              <span className="font-bold text-xl tracking-widest hidden md:block group-hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all">
                QALBU<span className="text-cyan-400">VERSE</span>
              </span>
            </div>

            {/* Menu Tengah - Border Tipis Neon */}
            <div className="flex gap-4 md:gap-8 text-sm md:text-base text-gray-100 font-medium bg-black/60 backdrop-blur-md px-6 py-2 rounded-full border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <button
                onClick={() => setHalaman("home")}
                className={`hover:text-cyan-400 transition-colors ${halaman === "home" ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}`}
              >
                Quran
              </button>
              <button
                onClick={() => setHalaman("jadwal")}
                className={`hover:text-cyan-400 transition-colors ${halaman === "jadwal" ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}`}
              >
                Jadwal
              </button>
              <button
                onClick={() => setHalaman("doa")}
                className={`hover:text-cyan-400 transition-colors ${halaman === "doa" ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}`}
              >
                Doa
              </button>
              <button
                onClick={() => setHalaman("hadits")}
                className={`hover:text-cyan-400 transition-colors ${halaman === "hadits" ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}`}
              >
                Hadits
              </button>
            </div>

            <button
              onClick={() => setHalaman("auth")}
              className="text-white hover:text-cyan-400 text-2xl transition-all hover:drop-shadow-[0_0_8px_rgba(34,211,238,1)]"
            >
              <FaUserCircle />
            </button>
          </nav>
        )}

        {halaman === "auth" && <Auth onBack={keHome} />}
        {halaman === "jadwal" && <JadwalSholat />}
        {halaman === "doa" && (
          <div className="pt-20">
            <DoaList />
          </div>
        )}
        {halaman === "hadits" && (
          <div className="pt-20">
            <HadithList />
          </div>
        )}
        {halaman === "detail-surat" && (
          <SuratDetail nomorSurat={suratPilihan} onBack={keHome} />
        )}

        {halaman === "home" && (
          <>
            <section className="h-screen flex flex-col justify-center items-center p-8 text-center relative">
              <div className="max-w-4xl z-10 mt-10">
                <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-tight drop-shadow-2xl">
                  ISLAMIC <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                    UNIVERSE
                  </span>
                </h1>
                <Typewriter sentences={kalimatHero} speed={40} delay={3000} />
                <a
                  href="#list-surat"
                  className="inline-block bg-cyan-500/10 border border-cyan-400 text-cyan-400 font-bold px-8 py-4 rounded-lg hover:bg-cyan-400 hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] backdrop-blur-md"
                >
                  Mulai Menjelajah
                </a>
              </div>
              <div className="absolute bottom-24 animate-bounce text-white/80">
                <FaArrowDown />
              </div>
            </section>
            <Features />
            <QuranList bukaSurat={bukaSurat} />
          </>
        )}

        {/* Footer dipasang disini (Di luar kondisi home, tapi di dalam main) */}
        {halaman !== "auth" && <Footer />}
      </main>
    </div>
  );
}
