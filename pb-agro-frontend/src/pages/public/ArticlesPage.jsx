import { useEffect, useState, useCallback } from 'react';
import { Search, Newspaper } from 'lucide-react';
import api from '../../api/axios';
import ArticleCard from '../../components/ArticleCard';

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchArticles = useCallback(() => {
    setLoading(true);
    api
      .get('/articles', { params: { search: search || undefined, per_page: 12 } })
      .then((res) => setArticles(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(fetchArticles, 400);
    return () => clearTimeout(timer);
  }, [fetchArticles]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800">Artikel & Tips</h1>
        <p className="text-stone-600 mt-1">Panduan seputar perawatan dan budidaya bibit buah.</p>
      </div>

      <div className="relative max-w-md mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari artikel..."
          className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white"
        />
      </div>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl h-72 animate-pulse border border-stone-100"></div>
          ))}
        </div>
      ) : articles.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-100">
          <Newspaper className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <p className="text-stone-600 font-medium">Belum ada artikel</p>
        </div>
      )}
    </div>
  );
}