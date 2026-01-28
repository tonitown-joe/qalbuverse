import { FaQuran } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black/10 backdrop-blur-xl border-t border-cyan-500/30 py-12 px-6 mt-20 relative z-50">
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="flex justify-center items-center gap-2 mb-6 opacity-80">
          <FaQuran className="text-cyan-400" />
          <span className="font-bold text-lg text-white tracking-widest">
            QALBU<span className="text-cyan-400">VERSE</span>
          </span>
        </div>

        <div className="w-16 h-1 bg-cyan-400/80 mx-auto rounded-full mb-6"></div>

        <p className="text-sm text-gray-200 mb-4 uppercase tracking-widest font-semibold">
          Credits to Open APIs
        </p>

        {/* Link Credits */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-200 mb-8">
          <a
            href="https://equran.id/apidev"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition-colors border-b border-transparent hover:border-cyan-400 pb-1"
          >
            📖 Quran Data
          </a>
          <span className="hidden md:inline text-white/10">•</span>
          <a
            href="https://github.com/gadingnst/islamic-api"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition-colors border-b border-transparent hover:border-cyan-400 pb-1"
          >
            📚 Hadith Data
          </a>
          <span className="hidden md:inline text-white/10">•</span>
          <a
            href="https://github.com/erfiant/doa-harian"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition-colors border-b border-transparent hover:border-cyan-400 pb-1"
          >
            🤲 Doa Data
          </a>
          <span className="hidden md:inline text-white/10">•</span>
          <a
            href="https://aladhan.com/prayer-times-api"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition-colors border-b border-transparent hover:border-cyan-400 pb-1"
          >
            🕌 Prayer Data
          </a>
        </div>

        <p className="text-xs text-gray-200 leading-relaxed">
          © 2026 Engineered with <span className="text-red-500">❤</span> by{" "}
          <strong>Zack</strong>.<br />
          Non-commercial project for educational purposes.
        </p>
      </div>
    </footer>
  );
}
