// Format harga ke Rupiah
export const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);

// Format tanggal ke format Indonesia
export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

// Generate link WhatsApp dinamis
export const generateWALink = (seedName) => {
  const number = import.meta.env.VITE_WA_NUMBER || '6281234567890';
  const text = `Halo PB Agro, saya tertarik membeli bibit ${seedName}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
};