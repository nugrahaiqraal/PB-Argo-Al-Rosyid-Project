import { Link } from 'react-router-dom';
import { Leaf, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-green-700 p-2 rounded-lg">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg">PB Agro Al Rosyid</h3>
          </div>
          <p className="text-sm leading-relaxed">
            Penyedia bibit tanaman buah berkualitas unggul, segar, dan siap tanam.
            Melayani dengan sepenuh hati sejak 2015.
          </p>
        </div>

        {/* Navigasi */}
        <div>
          <h4 className="text-white font-semibold mb-3">Navigasi</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-green-400">Beranda</Link></li>
            <li><Link to="/katalog" className="hover:text-green-400">Katalog</Link></li>
            <li><Link to="/artikel" className="hover:text-green-400">Artikel</Link></li>
            <li><Link to="/tentang" className="hover:text-green-400">Tentang</Link></li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h4 className="text-white font-semibold mb-3">Kontak</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
              <span>Jl. Raya Al Rosyid, Desa Sejahtera, Jawa Timur</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>info@pbagro.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-700 py-4 text-center text-xs">
        © {new Date().getFullYear()} PB Agro Al Rosyid. All rights reserved.
      </div>
    </footer>
  );
}