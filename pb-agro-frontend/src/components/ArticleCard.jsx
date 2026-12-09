import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { formatDate } from '../utils/format';

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/artikel/${article.slug}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-100 flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden bg-green-50">
        {article.image_url ? (
          <img
            src={article.image_url}
            alt={article.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Newspaper className="w-10 h-10 text-green-300" />
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-stone-400 mb-2">{formatDate(article.created_at)}</p>
        <h3 className="font-semibold text-stone-800 line-clamp-2 group-hover:text-green-700 transition">
          {article.title}
        </h3>
        <p className="text-sm text-stone-500 mt-2 line-clamp-2">{article.excerpt}</p>
      </div>
    </Link>
  );
}