import { FaCube, FaMosque, FaCompass } from "react-icons/fa";

export default function Features() {
  const fitur = [
    { icon: <FaCube />, judul: "3D Interaction", desc: "Jelajahi mushaf Al-Qur'an dengan sensasi visual interaktif yang nyata.", warna: "text-blue-400" },
    { icon: <FaMosque />, judul: "Prayer Times", desc: "Jadwal sholat akurat berbasis lokasi dengan notifikasi adzan merdu.", warna: "text-yellow-400" },
    { icon: <FaCompass />, judul: "Qibla Finder", desc: "Temukan arah kiblat presisi menggunakan teknologi Augmented Reality.", warna: "text-green-400" }
  ];

  return (
    <section className="w-full flex items-center justify-center px-6 py-10 z-20 relative">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        {fitur.map((item, index) => (
          <div key={index} className="group relative bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${item.warna === 'text-blue-400' ? 'from-blue-500' : item.warna === 'text-yellow-400' ? 'from-yellow-500' : 'from-green-500'} to-transparent rounded-3xl`} />
            <div className={`text-4xl mb-6 ${item.warna} bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/5`}>{item.icon}</div>
            <h3 className="text-2xl font-bold text-white mb-3">{item.judul}</h3>
            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}