import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react'; // 'Leaf' sudah dihapus

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            {/* Logo Gambar */}
            <div className="bg-white p-1.5 rounded-xl shadow-sm">
              <img 
                src="/logo.png" 
                alt="Logo PB Agro" 
                className="w-8 h-8 object-contain" 
              />
            </div>
            <h3 className="text-white font-bold text-lg">PB Agro Al Rosyid</h3>
          </div>
          <p className="text-sm leading-relaxed text-stone-400">
            Penyedia bibit tanaman buah berkualitas unggul, segar, dan siap tanam.
            Melayani dengan sepenuh hati sejak 2015.
          </p>
        </div>

        {/* Navigasi */}
        <div className="md:ml-8">
          <h4 className="text-white font-semibold mb-4">Navigasi</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-green-400 transition-colors">Beranda</Link></li>
            <li><Link to="/katalog" className="hover:text-green-400 transition-colors">Katalog</Link></li>
            <li><Link to="/artikel" className="hover:text-green-400 transition-colors">Artikel</Link></li>
            <li><Link to="/tentang" className="hover:text-green-400 transition-colors">Tentang</Link></li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h4 className="text-white font-semibold mb-4">Kontak</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-green-400" />
              <span className="text-stone-400">Jl. Raya Al Rosyid, Desa Sejahtera, Jawa Timur</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 flex-shrink-0 text-green-400" />
              <span className="text-stone-400">+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 flex-shrink-0 text-green-400" />
              <span className="text-stone-400">info@pbagro.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-stone-700/50 py-5 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} PB Agro Al Rosyid. All rights reserved.
      </div>
    </footer>
  );
}