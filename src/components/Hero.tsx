export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 bg-gradient-to-br from-[#6CA6D9] to-[#91C499] text-white">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Gerçek iyileşme, doğru adımla başlar 🌿
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-2xl">
        Pdrnet Terapi, profesyonel danışmanlarla içsel denge yolculuğuna çıkmanı sağlar.
      </p>
      <a
        href="/auth"
        className="bg-white text-[#2E2E2E] font-semibold px-6 py-3 rounded-full shadow-md hover:scale-105 transition-transform"
      >
        Terapistini Bul
      </a>
    </section>
  );
}
