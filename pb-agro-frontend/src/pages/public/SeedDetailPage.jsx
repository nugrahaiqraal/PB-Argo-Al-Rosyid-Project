import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Eye, MessageCircle, Sprout, Package, Tag } from 'lucide-react';
import api from '../../api/axios';
import Loading from '../../components/Loading';
import { generateWALink } from '../../utils/format';

export default function SeedDetailPage() {
  const { slug } = useParams();
  const [seed, setSeed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/seeds/${slug}`)
      .then((res) => setSeed(res.data.data))
      .catch((err) => setError(err.response?.status === 404 ? 'Bibit tidak ditemukan' : 'Gagal memuat data'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loading fullScreen />;
  if (error)
    return (
      <div className="max-w-3xl mx-auto text-center py-20 px-4">
        <p className="text-xl text-stone-700 mb-4">{error}</p>
        <Link to="/katalog" className="text-green-700 font-medium hover:underline">
          ← Kembali ke katalog
        </Link>
      </div>
    );

  const isAvailable = seed.stock_status === 'Tersedia';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/katalog" className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-green-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Katalog
      </Link>

      <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100">
        {/* Gambar */}
        <div>
          <div className="aspect-square rounded-xl overflow-hidden bg-green-50">
            {seed.image_url ? (
              <img src={seed.image_url} alt={seed.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Sprout className="w-24 h-24 text-green-300" />
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span
            className={`self-start text-xs font-semibold px-3 py-1 rounded-full mb-3 ${
              isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'
            }`}
          >
            {isAvailable ? 'Tersedia' : 'Habis'}
          </span>

          <h1 className="text-3xl font-bold text-stone-800 mb-2">{seed.name}</h1>

          <div className="flex items-center gap-4 text-sm text-stone-500 mb-6">
            {seed.category && (
              <span className="inline-flex items-center gap-1">
                <Tag className="w-4 h-4" /> {seed.category.name}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Eye className="w-4 h-4" /> {seed.views_count} dilihat
            </span>
            <span className="inline-flex items-center gap-1">
              <Package className="w-4 h-4" /> Stok: {seed.stock_status}
            </span>
          </div>

          <div className="bg-green-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-stone-500 mb-1">Harga</p>
            <p className="text-3xl font-bold text-green-700">
              {seed.price_formatted}
            </p>
          </div>

          {/* Tombol WhatsApp Dinamis */}
          {isAvailable ? (
            <a
              href={generateWALink(seed.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold transition shadow-md"
            >
              <MessageCircle className="w-5 h-5" /> Beli via WhatsApp
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center justify-center gap-2 bg-stone-200 text-stone-500 px-6 py-3.5 rounded-xl font-semibold cursor-not-allowed"
            >
              Stok Habis
            </button>
          )}

          <p className="text-xs text-stone-400 mt-3 text-center">
            Anda akan diarahkan ke WhatsApp dengan pesan otomatis berisi nama bibit ini.
          </p>
        </div>
      </div>

      {/* Deskripsi */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100 mt-8">
        <h2 className="text-xl font-bold text-stone-800 mb-4">Deskripsi Bibit</h2>
        <div className="prose prose-stone max-w-none text-stone-600 whitespace-pre-line leading-relaxed">
          {seed.description}
        </div>
      </div>
    </div>
  );
}