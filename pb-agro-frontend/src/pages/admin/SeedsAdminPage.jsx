import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Search, Sprout, Eye } from 'lucide-react';
import api from '../../api/axios';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import Modal from '../../components/admin/Modal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import Loading from '../../components/Loading';

const emptyForm = {
  name: '',
  category_id: '',
  description: '',
  price: '',
  stock_status: 'Tersedia',
};

export default function SeedsAdminPage() {
  const [seeds, setSeeds] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchSeeds = useCallback(() => {
    setLoading(true);
    api
      .get('/admin/seeds', { params: { search: search || undefined, per_page: 50 } })
      .then((res) => setSeeds(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.data));
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetchSeeds, 400);
    return () => clearTimeout(timer);
  }, [fetchSeeds]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview(null);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (seed) => {
    setEditing(seed);
    setForm({
      name: seed.name,
      category_id: seed.category?.id || '',
      description: seed.description,
      price: seed.price,
      stock_status: seed.stock_status,
    });
    setImageFile(null);
    setImagePreview(seed.image_url);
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

    // Gunakan FormData karena ada file upload
    const data = new FormData();
    data.append('name', form.name);
    data.append('category_id', form.category_id);
    data.append('description', form.description);
    data.append('price', form.price);
    data.append('stock_status', form.stock_status);
    if (imageFile) data.append('image', imageFile);
    // Laravel butuh _method=PUT untuk update dengan FormData
    if (editing) data.append('_method', 'PUT');

    try {
      const url = editing ? `/admin/seeds/${editing.id}` : '/admin/seeds';
      await api.post(url, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setModalOpen(false);
      fetchSeeds();
    } catch (err) {
      const errors = err.response?.data?.errors;
      const first = errors ? Object.values(errors)[0][0] : null;
      setFormError(first || err.response?.data?.message || 'Gagal menyimpan data.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/admin/seeds/${deleteTarget.id}`);
      setDeleteTarget(null);
      fetchSeeds();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <AdminPageHeader
        title="Kelola Bibit"
        subtitle="Tambah, edit, dan hapus data bibit tanaman."
        action={
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            <Plus className="w-4 h-4" /> Tambah Bibit
          </button>
        }
      />

      {/* Search */}
      <div className="relative max-w-sm mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari bibit..."
          className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        {loading ? (
          <Loading />
        ) : seeds.length === 0 ? (
          <div className="text-center py-12 text-stone-400">Belum ada data bibit.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 border-b border-stone-100">
                <tr className="text-left text-stone-600">
                  <th className="px-4 py-3 font-medium">Bibit</th>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="px-4 py-3 font-medium">Harga</th>
                  <th className="px-4 py-3 font-medium">Stok</th>
                  <th className="px-4 py-3 font-medium">Views</th>
                  <th className="px-4 py-3 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {seeds.map((seed) => (
                  <tr key={seed.id} className="border-b border-stone-50 hover:bg-stone-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-50 flex-shrink-0 overflow-hidden">
                          {seed.image_url ? (
                            <img src={seed.image_url} alt={seed.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Sprout className="w-5 h-5 text-green-300" />
                            </div>
                          )}
                        </div>
                        <span className="font-medium text-stone-800">{seed.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-stone-600">{seed.category?.name || '-'}</td>
                    <td className="px-4 py-3 text-stone-600">{seed.price_formatted}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        seed.stock_status === 'Tersedia' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'
                      }`}>
                        {seed.stock_status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-stone-500">
                      <span className="inline-flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {seed.views_count}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button onClick={() => openEdit(seed)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteTarget(seed)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Form Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Bibit' : 'Tambah Bibit'}>
        {formError && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-4">{formError}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Nama Bibit *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Kategori *</label>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                required
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
              >
                <option value="">Pilih kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Stok *</label>
              <select
                value={form.stock_status}
                onChange={(e) => setForm({ ...form, stock_status: e.target.value })}
                className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
              >
                <option value="Tersedia">Tersedia</option>
                <option value="Habis">Habis</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Harga (Rp) *</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
              min="0"
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Deskripsi *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              rows={5}
              className="w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Foto Bibit (opsional)</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="mt-2 w-32 h-32 object-cover rounded-lg border" />
            )}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50">
              Batal
            </button>
            <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-green-700 text-white hover:bg-green-800 disabled:opacity-60">
              {saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Hapus Bibit"
        message={`Yakin ingin menghapus "${deleteTarget?.name}"? Data yang dihapus tidak dapat dikembalikan.`}
      />
    </div>
  );
}