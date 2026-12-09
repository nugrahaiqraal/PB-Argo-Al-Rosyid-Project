import { useEffect, useState, useCallback } from 'react';
import { Search, Filter, X } from 'lucide-react';
import api from '../../api/axios';
import SeedCard from '../../components/SeedCard';

export default function CatalogPage() {
  const [seeds, setSeeds] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter state
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('created_at');

  // Ambil daftar kategori sekali saja
  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.data));
  }, []);

  // Fetch seeds setiap filter berubah
  const fetchSeeds = useCallback(() => {
    setLoading(true);
    api
      .get('/seeds', {
        params: {
          search: search || undefined,
          category: category || undefined,
          sort_by: sortBy,
          per_page: 24,
        },
      })
      .then((res) => setSeeds(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [search, category, sortBy]);

  // Debounce search 400ms agar tidak spam API
  useEffect(() => {
    const timer = setTimeout(fetchSeeds, 400);
    return () => clearTimeout(timer);
  }, [fetchSeeds]);

  const resetFilters = () => {
    setSearch('');
    setCategory('');
    setSortBy('created_at');
  };

  const hasFilter = search || category || sortBy !== 'created_at';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800">Katalog Bibit</h1>
        <p className="text-stone-600 mt-1">Temukan bibit tanaman buah unggul pilihan Anda.</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-8 border border-stone-100">
        <div className="grid md:grid-cols-12 gap-3">
          {/* Search */}
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama bibit..."
              className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Kategori */}
          <div className="md:col-span-3 relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none appearance-none bg-white"
            >
              <option value="">Semua Kategori</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2.5 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
            >
              <option value="created_at">Terbaru</option>
              <option value="views_count">Terpopuler</option>
              <option value="price">Harga</option>
              <option value="name">Nama A-Z</option>
            </select>
          </div>
        </div>

        {hasFilter && (
          <button
            onClick={resetFilters}
            className="mt-3 inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
          >
            <X className="w-3.5 h-3.5" /> Reset Filter
          </button>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl h-72 animate-pulse border border-stone-100"></div>
          ))}
        </div>
      ) : seeds.length > 0 ? (
        <>
          <p className="text-sm text-stone-500 mb-4">Menampilkan {seeds.length} bibit</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {seeds.map((seed) => (
              <SeedCard key={seed.id} seed={seed} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-100">
          <Search className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <p className="text-stone-600 font-medium">Tidak ada bibit ditemukan</p>
          <p className="text-sm text-stone-400 mt-1">Coba ubah kata kunci atau reset filter.</p>
        </div>
      )}
    </div>
  );
}