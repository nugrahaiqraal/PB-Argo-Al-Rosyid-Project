import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <Sprout className="w-20 h-20 text-green-300 mb-4" />
      <h1 className="text-5xl font-bold text-stone-800 mb-2">404</h1>
      <p className="text-stone-500 mb-6">Halaman yang Anda cari tidak ditemukan.</p>
      <Link to="/" className="bg-green-700 hover:bg-green-800 text-white px-6 py-2.5 rounded-lg font-medium">
        Kembali ke Beranda
      </Link>
    </div>
  );
}