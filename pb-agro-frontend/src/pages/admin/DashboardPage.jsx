import { useEffect, useState } from 'react';
import { Sprout, Newspaper, FolderTree, Eye, TrendingUp } from 'lucide-react';
import api from '../../api/axios';
import Loading from '../../components/Loading';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/statistics')
      .then((res) => setStats(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;
  if (!stats) return <p className="text-stone-500">Gagal memuat statistik.</p>;

  const cards = [
    { label: 'Total Bibit', value: stats.total_seeds, icon: Sprout, color: 'bg-green-100 text-green-700' },
    { label: 'Total Artikel', value: stats.total_articles, icon: Newspaper, color: 'bg-blue-100 text-blue-700' },
    { label: 'Total Kategori', value: stats.total_categories, icon: FolderTree, color: 'bg-amber-100 text-amber-700' },
    { label: 'Total Views', value: stats.total_views, icon: Eye, color: 'bg-purple-100 text-purple-700' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800 mb-1">Dashboard</h1>
      <p className="text-stone-500 text-sm mb-6">Ringkasan performa katalog PB Agro.</p>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-stone-100">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${c.color}`}>
              <c.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-stone-800">{c.value.toLocaleString('id-ID')}</p>
            <p className="text-sm text-stone-500">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Top Seeds */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-green-700" />
          <h2 className="font-semibold text-stone-800">5 Bibit Terpopuler</h2>
        </div>

        {stats.top_seeds.length === 0 ? (
          <p className="text-sm text-stone-400">Belum ada data kunjungan.</p>
        ) : (
          <div className="space-y-3">
            {stats.top_seeds.map((seed, i) => (
              <div key={seed.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition">
                <span className="w-6 h-6 rounded-full bg-green-700 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <div className="w-10 h-10 rounded-lg bg-green-50 flex-shrink-0 overflow-hidden">
                  {seed.image_url ? (
                    <img src={seed.image_url} alt={seed.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sprout className="w-5 h-5 text-green-300" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-stone-800 truncate">{seed.name}</p>
                  <p className="text-xs text-stone-400">{seed.category || '-'}</p>
                </div>
                <span className="flex items-center gap-1 text-sm text-stone-500 flex-shrink-0">
                  <Eye className="w-4 h-4" /> {seed.views_count}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}