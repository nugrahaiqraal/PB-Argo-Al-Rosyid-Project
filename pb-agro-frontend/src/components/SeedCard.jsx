import { Link } from 'react-router-dom';
import { Eye, Sprout } from 'lucide-react';
import { formatRupiah } from '../utils/format';

export default function SeedCard({ seed }) {
  return (
    <Link
      to={`/katalog/${seed.slug}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-100 flex flex-col"
    >
      {/* Gambar */}
      <div className="relative aspect-square overflow-hidden bg-green-50">
        {seed.image_url ? (
          <img
            src={seed.image_url}
            alt={seed.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Sprout className="w-12 h-12 text-green-300" />
          </div>
        )}

        {/* Badge Stok */}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
            seed.stock_status === 'Tersedia'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {seed.stock_status}
        </span>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {seed.category && (
          <p className="text-xs text-green-700 font-medium mb-1">{seed.category.name}</p>
        )}
        <h3 className="font-semibold text-stone-800 line-clamp-2 group-hover:text-green-700 transition">
          {seed.name}
        </h3>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <p className="text-green-700 font-bold">{seed.price_formatted || formatRupiah(seed.price)}</p>
          <span className="flex items-center gap-1 text-xs text-stone-400">
            <Eye className="w-3.5 h-3.5" /> {seed.views_count}
          </span>
        </div>
      </div>
    </Link>
  );
}