import { useState } from "react";
import { FaUser, FaLock, FaEnvelope, FaArrowLeft } from "react-icons/fa";

export default function Auth({ onBack }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
      <button
        onClick={onBack}
        className="absolute top-8 left-8 text-white flex items-center gap-2 hover:text-cyan-400 transition"
      >
        <FaArrowLeft /> Kembali
      </button>
      <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          {isLogin ? "Welcome Back" : "Join QalbuVerse"}
        </h2>
        <form className="space-y-4 mt-8">
          {!isLogin && (
            <div className="bg-black/30 p-3 rounded-xl border border-white/5 flex items-center gap-3">
              <FaUser className="text-gray-500" />
              <input
                type="text"
                placeholder="Nama Lengkap"
                className="bg-transparent outline-none text-white w-full text-sm"
              />
            </div>
          )}
          <div className="bg-black/30 p-3 rounded-xl border border-white/5 flex items-center gap-3">
            <FaEnvelope className="text-gray-500" />
            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent outline-none text-white w-full text-sm"
            />
          </div>
          <div className="bg-black/30 p-3 rounded-xl border border-white/5 flex items-center gap-3">
            <FaLock className="text-gray-500" />
            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none text-white w-full text-sm"
            />
          </div>
          <button className="w-full bg-transparent border-cyan-400 border-2 hover:bg-cyan-400 hover:text-white/1 text-white black font-bold py-3 rounded-xl hover:bg-cyan-400 transition mt-4">
            {isLogin ? "MASUK" : "DAFTAR"}
          </button>
        </form>
        <p className="text-center text-gray-400 text-sm mt-6">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-cyan-400 font-bold hover:underline"
          >
            {isLogin ? "Daftar di sini" : "Login di sini"}
          </button>
        </p>
      </div>
    </div>
  );
}
