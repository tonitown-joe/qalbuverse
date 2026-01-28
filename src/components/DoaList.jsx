import { useState, useEffect } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";

export default function DoaList() {
  const [doa, setDoa] = useState([]);
  const [cari, setCari] = useState("");

  useEffect(() => {
    axios
      .get("https://open-api.my.id/api/doa")
      .then((res) => setDoa(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filterDoa = doa.filter((item) =>
    item.judul.toLowerCase().includes(cari.toLowerCase()),
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 min-h-screen">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-white mb-4">
          Kumpulan <span className="text-cyan-400">Doa</span>
        </h2>
        <div className="max-w-md mx-auto relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari doa..."
            className="w-full bg-black/40 border border-white/20 rounded-full py-3 pl-10 pr-4 text-white focus:border-cyan-400 outline-none backdrop-blur-sm"
            onChange={(e) => setCari(e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filterDoa.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition"
          >
            <h3 className="text-lg font-bold text-cyan-400 mb-3">
              {item.judul}
            </h3>
            <p
              className="text-right font-serif text-2xl text-white mb-3 leading-loose"
              style={{ fontFamily: "Amiri" }}
            >
              {item.arab}
            </p>
            <p className="text-white font-bold text-sm italic">
              "{item.terjemah}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
