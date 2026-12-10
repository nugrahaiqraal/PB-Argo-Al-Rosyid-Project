import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Sprout, FolderTree, Newspaper, LogOut, ExternalLink } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/seeds', label: 'Bibit', icon: Sprout },
  { to: '/admin/categories', label: 'Kategori', icon: FolderTree },
  { to: '/admin/articles', label: 'Artikel', icon: Newspaper },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
      isActive
        ? 'bg-green-700 text-white font-medium'
        : 'text-stone-300 hover:bg-stone-700 hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex bg-stone-100">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-white flex flex-col fixed h-full">
        <div className="p-5 border-b border-stone-700 flex items-center gap-3">
          {/* LOGO BARU DI SINI */}
          <img 
            src="/logo.png" 
            alt="Logo PB Agro" 
            className="w-9 h-9 object-contain bg-white rounded-lg p-1" 
          />
          <div>
            <p className="font-bold text-green-400 leading-tight">PB Agro</p>
            <p className="text-[10px] text-stone-400">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-stone-700 space-y-1">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-stone-300 hover:bg-stone-700 hover:text-white"
          >
            <ExternalLink className="w-5 h-5" /> Lihat Website
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-red-300 hover:bg-red-900/40 hover:text-red-100"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="font-semibold text-stone-800">Panel Administrator</h2>
          <span className="text-sm text-stone-500">Halo, {user?.name || 'Admin'} 👋</span>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}