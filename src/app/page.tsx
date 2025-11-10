"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

export default function Home() {
  return (
    <main className="min-h-screen text-[#2F3E46] bg-gradient-to-b from-[#F0FDF9] via-[#E6FAF5] to-white">
      
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-lg border-b border-slate-200/60 shadow-sm">
        <div className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="PDRNet" width={45} height={45} className="rounded-full shadow-sm" />
            <span className="font-semibold text-xl text-[#4A7C59]">PDRNet</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#how" className="hover:text-[#4A7C59] transition">Nasıl Çalışır</a>
            <a href="#about" className="hover:text-[#4A7C59] transition">Hakkımızda</a>
            <a href="#blog" className="hover:text-[#4A7C59] transition">Blog</a>
            <a href="#faq" className="hover:text-[#4A7C59] transition">SSS</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/auth" className="px-5 py-2 rounded-xl text-sm font-medium border border-[#4A7C59]/40 text-[#4A7C59] hover:bg-[#EAF7F0] transition">
              Giriş Yap
            </Link>
            <Link href="/auth" className="px-5 py-2 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#4A7C59] to-[#6ABF69] shadow-md hover:opacity-90 transition">
              Hemen Başla
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <motion.section {...fadeIn} className="py-24 md:py-32 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-semibold leading-tight"
            >
              <span className="text-[#4A7C59]">Gerçek huzur</span>,  
              kendini keşfetmekle başlar.
            </motion.h1>
            <p className="mt-6 text-lg text-slate-600 max-w-md">
              PDRNet, güvenli online danışmanlık deneyimiyle içsel dengeye ulaşmana yardımcı olur.  
              Bilimsel, profesyonel ve insana dokunan bir yaklaşımla.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/auth" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#4A7C59] to-[#6ABF69] text-white shadow-md hover:scale-105 transition">
                Terapini Başlat
              </Link>
              <Link href="/auth" className="px-6 py-3 rounded-2xl border border-slate-300 hover:bg-white transition">
                Danışman Ol
              </Link>
            </div>

            <div className="mt-6 text-sm text-slate-500">
              %100 Gizlilik • Bilimsel Yaklaşım • Profesyonel Destek
            </div>
          </div>

          <div className="relative">
            <Image
              src="/therapy.png"
              alt="Terapi illüstrasyonu"
              width={520}
              height={520}
              className="w-full max-w-lg mx-auto drop-shadow-2xl"
              priority
            />
            <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-3xl bg-[#A9D9AD]/50 blur-2xl -z-10" />
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-3xl bg-[#8CC4C0]/50 blur-2xl -z-10" />
          </div>
        </div>
      </motion.section>

      {/* HOW IT WORKS */}
      <motion.section {...fadeIn} id="how" className="bg-white py-20 border-t border-slate-200/70">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-semibold text-center mb-14 text-[#2F3E46]">
            3 Adımda Destek Al
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'İhtiyacını Belirle', desc: 'Kaygı, stres, ilişki gibi alanlarda hedefini seç.' },
              { title: 'Danışmanını Seç', desc: 'Uzmanlık, fiyat ve şehir kriterlerine göre sana en uygun kişiyi bul.' },
              { title: 'Görüşmeye Başla', desc: 'Güvenli platform üzerinden hemen ilk görüşmeni planla.' },
            ].map((step, i) => (
              <motion.div key={i} className="bg-[#F7FCFA] rounded-2xl p-8 border border-[#A9D9AD]/40 hover:shadow-md transition">
                <div className="h-10 w-10 rounded-xl bg-[#A9D9AD]/60 text-[#2F3E46] grid place-items-center font-semibold">{i + 1}</div>
                <h3 className="mt-4 font-semibold text-lg">{step.title}</h3>
                <p className="mt-2 text-slate-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#E6FAF5] via-white to-[#E6FAF5] border-t border-slate-200/60 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600 gap-3">
          <p>© {new Date().getFullYear()} <span className="font-semibold text-[#4A7C59]">PDRNet</span> • Profesyonel Psikolojik Danışma</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#4A7C59] transition">Gizlilik</a>
            <a href="#" className="hover:text-[#4A7C59] transition">KVKK</a>
            <a href="#" className="hover:text-[#4A7C59] transition">İletişim</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
