import Modal from './Modal';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title || 'Konfirmasi'} maxWidth="max-w-md">
      <div className="flex gap-3 mb-5">
        <div className="bg-red-100 p-2 rounded-full h-fit">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <p className="text-stone-600">{message || 'Apakah Anda yakin ingin melanjutkan?'}</p>
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={onClose} className="px-4 py-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50">
          Batal
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? 'Menghapus...' : 'Hapus'}
        </button>
      </div>
    </Modal>
  );
}