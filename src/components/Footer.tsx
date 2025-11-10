export default function Footer() {
  return (
    <footer className="bg-[#6CA6D9] text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">© 2025 Pdrnet Terapi. Tüm hakları saklıdır.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#2E2E2E] transition">Instagram</a>
          <a href="#" className="hover:text-[#2E2E2E] transition">LinkedIn</a>
          <a href="#" className="hover:text-[#2E2E2E] transition">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
