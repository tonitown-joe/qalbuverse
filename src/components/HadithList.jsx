import { useState, useEffect } from "react";
import axios from "axios";
import { FaBook, FaArrowLeft, FaHashtag } from "react-icons/fa";

export default function HadithList() {
  const [books, setBooks] = useState([]);
  const [activeBook, setActiveBook] = useState(null);
  const [hadiths, setHadiths] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get("https://api.hadith.gading.dev/books")
      .then((res) => setBooks(res.data.data));
  }, []);

  const bukaKitab = async (id) => {
    setActiveBook(id);
    setLoading(true);
    setHadiths([]);
    try {
      const res = await axios.get(
        `https://api.hadith.gading.dev/books/${id}?range=1-50`,
      );
      setHadiths(res.data.data.hadiths);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 min-h-screen">
      {activeBook ? (
        <div>
          <button
            onClick={() => setActiveBook(null)}
            className="flex items-center gap-2 text-yellow-500 mb-8 font-bold bg-black/30 px-4 py-2 rounded-full border border-white/10"
          >
            <FaArrowLeft /> Kembali
          </button>
          <h2 className="text-3xl font-bold text-white mb-8 capitalize">
            Kitab <span className="text-cyan-400">{activeBook}</span>
          </h2>
          {loading ? (
            <div className="text-center text-yellow-500 animate-pulse">
              Memuat Hadits...
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {hadiths.map((item) => (
                <div
                  key={item.number}
                  className="bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl"
                >
                  <div className="flex items-center gap-2 mb-4 text-cyan-400 font-bold text-sm">
                    <FaHashtag /> Hadits No. {item.number}
                  </div>
                  <p
                    className="text-right text-2xl text-white font-serif leading-loose mb-6"
                    style={{ fontFamily: "Amiri", lineHeight: "2.2" }}
                  >
                    {item.arab}
                  </p>
                  <div className="text-left border-l-2 border-yellow-500/30 pl-4">
                    <p className="text-gray-300 text-lg">{item.id}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Pustaka <span className="text-cyan-400">Hadits</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                onClick={() => bukaKitab(book.id)}
                className="group cursor-pointer bg-cyan-400/5 backdrop-blur-md border border-cyan-400/10 p-6 rounded-2xl flex items-center gap-4 hover:border-cyan-400 transition"
              >
                <div className="w-14 h-14 bg-gray-800 text-gray-100 rounded-full flex items-center justify-center text-2xl group-hover:bg-cyan-400 group-hover:text-black transition-colors">
                  <FaBook />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 capitalize">
                    {book.name}
                  </h3>
                  <p className="text-sm text-white group-hover:text-cyan-400">
                    {book.available} Hadits
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
