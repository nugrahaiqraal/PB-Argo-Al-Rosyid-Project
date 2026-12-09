import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Newspaper } from 'lucide-react';
import api from '../../api/axios';
import Loading from '../../components/Loading';
import { formatDate } from '../../utils/format';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/articles/${slug}`)
      .then((res) => setArticle(res.data.data))
      .catch((err) => setError(err.response?.status === 404 ? 'Artikel tidak ditemukan' : 'Gagal memuat artikel'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loading fullScreen />;
  if (error)
    return (
      <div className="max-w-3xl mx-auto text-center py-20 px-4">
        <p className="text-xl text-stone-700 mb-4">{error}</p>
        <Link to="/artikel" className="text-green-700 font-medium hover:underline">← Kembali ke artikel</Link>
      </div>
    );

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/artikel" className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-green-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Artikel
      </Link>

      <p className="text-sm text-stone-400 mb-2">{formatDate(article.created_at)}</p>
      <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-6 leading-tight">{article.title}</h1>

      {article.image_url ? (
        <div className="aspect-video rounded-xl overflow-hidden mb-8 bg-green-50">
          <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="aspect-video rounded-xl mb-8 bg-green-50 flex items-center justify-center">
          <Newspaper className="w-16 h-16 text-green-300" />
        </div>
      )}

      <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed whitespace-pre-line">
        {article.content}
      </div>
    </article>
  );
}