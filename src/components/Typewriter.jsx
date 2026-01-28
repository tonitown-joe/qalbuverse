import { useState, useEffect } from "react";

export default function Typewriter({ sentences, speed = 50, delay = 2000 }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0); // Index huruf
  const [sentenceIndex, setSentenceIndex] = useState(0); // Index kalimat
  const [isFading, setIsFading] = useState(false); // Status sedang menghilang

  useEffect(() => {
    // 1. Jika sedang proses mengetik (belum selesai satu kalimat)
    if (index < sentences[sentenceIndex].length && !isFading) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + sentences[sentenceIndex][index]);
        setIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }

    // 2. Jika sudah selesai mengetik satu kalimat
    else if (index === sentences[sentenceIndex].length && !isFading) {
      const timeout = setTimeout(() => {
        setIsFading(true);
      }, delay);

      return () => clearTimeout(timeout);
    }

    // 3. Jika sedang Fade Out (Menunggu transisi opacity selesai)
    else if (isFading) {
      const timeout = setTimeout(() => {
        setIsFading(false);
        setText("");
        setIndex(0);
        setSentenceIndex((prev) => (prev + 1) % sentences.length);
      }, 1000);

      return () => clearTimeout(timeout);
    }
  }, [index, isFading, sentences, sentenceIndex, speed, delay]);

  return (
    <div
      className={`transition-opacity duration-1000 ease-in-out ${isFading ? "opacity-0" : "opacity-100"}`}
    >
      <p className="text-gray-100 text-lg mb-8 max-w-lg mx-auto backdrop-blur-sm bg-black/20 p-4 rounded-xl border border-white/5 min-h-[120px] flex items-center justify-center">
        <span>
          {text}
          {/* Kursor Berkedip */}
          <span className="animate-pulse text-cyan-400 font-bold">|</span>
        </span>
      </p>
    </div>
  );
}
