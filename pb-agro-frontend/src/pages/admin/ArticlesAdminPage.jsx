import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Search, Newspaper } from 'lucide-react';
import api from '../../api/axios';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import Modal from '../../components/admin/Modal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Loading from '../../components/Loading';
import { formatDate } from '../../utils/format';

const emptyForm = { title: '', content: '' };

export default function ArticlesAdminPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchArticles = useCallback(() => {
    setLoading(true);
    api
      .get('/admin/articles', { params: { search: search || undefined, per_page: 50 } })
      .then((res) => setArticles(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(fetchArticles, 400);
    return () => clearTimeout(timer);
  }, [fetchArticles]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview(null);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (article) => {
    setEditing(article);
    setForm({ title: article.title, content: article.content });
    setImageFile(null);
    setImagePreview(article.image_url);
    setFormError('');
    setModalOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError('');

    const data = new FormData();
    data.append('title', form.title);
    data.append('content', form.content);
    if (imageFile) data.append('image', imageFile);
    if (editing) data.append('_method', 'PUT');

    try {
      const url = editing ? `/admin/articles/${editing.id}` : '/admin/articles';
      await api.post(url, data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setModalOpen(false);
      fetchArticles();
    } catch (err) {
      const errors = err.response?.data?.errors;
      const first = errors ? Object.values(errors)[0][0] : null;
      setFormError(first || err.response?.data?.message || 'Gagal menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/admin/articles/${deleteTarget.id}`);
      setDeleteTarget(null);
      fetchArticles();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <AdminPageHeader
        title="Kelola Artikel"
        subtitle="Tulis dan kelola artikel edukasi seputar bibit buah."
        action={
          <button onClick={openCreate} className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
            <Plus className="w-4 h-4" /> Tambah Artikel
          </button>
        }
      />

      <div className="relative max-w-sm mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari artikel..."
          className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        {loading ? (
          <Loading />
        ) : articles.length === 0 ? (
          <div className="text-center py-12 text-stone-400">Belum ada artikel.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr className="text-left text-stone-600">
                <th className="px-4 py-3 font-medium">Judul</th>
                <th className="px-4 py-3 font-medium">Tanggal</th>
                <th className="px-4 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id} className="border-b border-stone-50 hover:bg-stone-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-10 rounded-lg bg-green-50 flex-shrink-0 overflow-hidden">
                        {a.image_url ? (
                          <img src={a.image_url} alt={a.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Newspaper className="w-5 h-5 text-green-300" />
                          </div>
                        )}
                      </div>
                      <span className="font-medium text-stone-800 line-clamp-2">{a.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-stone-500 text-xs">{formatDate(a.created_at)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => openEdit(a)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(a)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Form Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Artikel' : 'Tambah Artikel'}>
        {formError && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-4">{formError}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Judul *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Konten *</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
              rows={10}
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Gambar (opsional)</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="mt-2 w-48 h-28 object-cover rounded-lg border" />
            )}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50">Batal</button>
            <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-green-700 text-white hover:bg-green-800 disabled:opacity-60">
              {saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Hapus Artikel"
        message={`Yakin ingin menghapus artikel "${deleteTarget?.title}"?`}
      />
    </div>
  );
}