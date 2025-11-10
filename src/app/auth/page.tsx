"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<any>(auth.currentUser);

  const googleProvider = new GoogleAuthProvider();
  const appleProvider = new OAuthProvider("apple.com");

  // E-posta / Şifre işlemleri
  const handleAuth = async () => {
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("Kayıt başarılı 🎉 Artık giriş yapabilirsiniz.");
        setIsRegister(false);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("Giriş başarılı 👋");
        setUser(auth.currentUser);
      }
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  // Google ile giriş
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      setUser(auth.currentUser);
      setMessage("Google ile giriş başarılı ✅");
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  // Apple ile giriş
  const handleAppleLogin = async () => {
    try {
      await signInWithPopup(auth, appleProvider);
      setUser(auth.currentUser);
      setMessage("Apple ile giriş başarılı 🍎");
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setMessage("Çıkış yapıldı 👋");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 p-6">
      <div className="relative bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl w-full max-w-md p-8 border border-white/40 transition-all">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {isRegister ? "Hesap Oluştur" : "Hoş Geldin 👋"}
        </h1>

        {!user ? (
          <>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="password"
                placeholder="Şifre"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <button
              onClick={handleAuth}
              className="w-full mt-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-md"
            >
              {isRegister ? "Kayıt Ol" : "Giriş Yap"}
            </button>

            <div className="flex flex-col gap-2 mt-4">
              <button
                onClick={handleGoogleLogin}
                className="w-full py-3 rounded-xl bg-white border border-gray-300 flex items-center justify-center gap-2 hover:bg-gray-50 transition-all shadow-sm"
              >
                <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" />
                Google ile Giriş Yap
              </button>

              <button
                onClick={handleAppleLogin}
                className="w-full py-3 rounded-xl bg-black text-white flex items-center justify-center gap-2 hover:bg-gray-900 transition-all shadow-sm"
              >
                <img src="https://www.svgrepo.com/show/349446/apple.svg" className="w-5 h-5 invert" />
                Apple ile Giriş Yap
              </button>
            </div>

            <p
              onClick={() => setIsRegister(!isRegister)}
              className="mt-6 text-sm text-blue-600 text-center cursor-pointer hover:underline"
            >
              {isRegister
                ? "Zaten hesabınız var mı? Giriş yapın"
                : "Hesabınız yok mu? Hemen oluşturun"}
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Merhaba, {user.displayName || user.email}
            </h2>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-gray-700 text-white rounded-xl hover:bg-gray-800 transition"
            >
              Çıkış Yap
            </button>
          </div>
        )}

        {message && (
          <p className="mt-5 text-center text-sm text-gray-600 font-medium">{message}</p>
        )}
      </div>
    </div>
  );
}
