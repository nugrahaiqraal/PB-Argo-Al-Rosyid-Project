import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // 'Leaf' sudah dihapus karena pakai gambar kustom

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/katalog', label: 'Katalog Bibit' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/tentang', label: 'Tentang Kami' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `transition-colors hover:text-green-700 ${
      isActive ? 'text-green-700 font-semibold' : 'text-stone-700'
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            {/* Gambar Logo Kustom */}
            <img 
              src="/logo.png" 
              alt="Logo PB Agro" 
              className="w-10 h-10 object-contain" 
            />
            <div>
              <p className="font-bold text-green-700 leading-tight">PB Agro</p>
              <p className="text-[10px] text-stone-500 leading-tight">Al Rosyid</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/katalog"
              className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-800 transition"
            >
              Pesan Bibit
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-stone-700"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 space-y-2">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className="block py-2 text-stone-700 hover:text-green-700"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}