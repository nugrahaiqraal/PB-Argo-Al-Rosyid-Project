import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Truck, ShieldCheck, Sprout, Star } from 'lucide-react';
import api from '../../api/axios';
import SeedCard from '../../components/SeedCard';
import SectionTitle from '../../components/SectionTitle';

export default function LandingPage() {
  const [featuredSeeds, setFeaturedSeeds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ambil bibit terpopuler (sort by views) untuk produk unggulan
    api
      .get('/seeds', { params: { sort_by: 'views_count', sort_dir: 'desc', per_page: 8 } })
      .then((res) => setFeaturedSeeds(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const advantages = [
    { icon: Leaf, title: 'Bibit Unggul', desc: 'Bersertifikat & berasal dari indukan produktif pilihan.' },
    { icon: Truck, title: 'Pengiriman Aman', desc: 'Dikemas khusus agar bibit tetap segar sampai tujuan.' },
    { icon: ShieldCheck, title: 'Garansi Hidup', desc: 'Jaminan bibit hidup saat diterima atau uang kembali.' },
  ];

  const testimonials = [
    { name: 'Pak Budi', location: 'Malang', text: 'Bibit mangganya tumbuh subur, sudah berbuah di tahun kedua. Pelayanan cepat dan ramah!' },
    { name: 'Bu Siti', location: 'Surabaya', text: 'Sudah 3x pesan di PB Agro. Kualitas bibit konsisten dan kemasan rapi. Recommended!' },
    { name: 'Pak Andi', location: 'Kediri', text: 'Awalnya ragu beli online, ternyata bibit datang segar. Sekarang jadi langganan tetap.' },
  ];

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-green-100 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-green-200/40 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
              <Sprout className="w-4 h-4" /> Bibit Berkualitas Sejak 2015
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 leading-tight mb-4">
              Wujudkan Kebun Buah <span className="text-green-700">Impian Anda</span>
            </h1>
            <p className="text-stone-600 text-lg mb-8 leading-relaxed">
              Katalog bibit tanaman buah unggul, segar, dan siap tanam dari PB Agro Al Rosyid.
              Pesan mudah langsung via WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/katalog"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-medium transition shadow-md"
              >
                Lihat Katalog <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/tentang"
                className="inline-flex items-center gap-2 bg-white border border-stone-200 text-stone-700 px-6 py-3 rounded-lg font-medium hover:border-green-700 hover:text-green-700 transition"
              >
                Tentang Kami
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-6 rotate-2">
              <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-50 rounded-xl flex items-center justify-center">
                <Sprout className="w-32 h-32 text-green-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEUNGGULAN ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Mengapa Kami" title="Keunggulan PB Agro" center />
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {advantages.map((a, i) => (
              <div key={i} className="bg-green-50 rounded-xl p-6 text-center hover:shadow-md transition">
                <div className="bg-green-700 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <a.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-stone-800 mb-2">{a.title}</h3>
                <p className="text-sm text-stone-600">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUK UNGGULAN ===== */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <SectionTitle subtitle="Pilihan Terbaik" title="Produk Unggulan" />
            <Link to="/katalog" className="text-green-700 font-medium hover:underline flex items-center gap-1">
              Lihat Semua <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl h-64 animate-pulse"></div>
              ))}
            </div>
          ) : featuredSeeds.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featuredSeeds.slice(0, 8).map((seed) => (
                <SeedCard key={seed.id} seed={seed} />
              ))}
            </div>
          ) : (
            <p className="text-center text-stone-500 py-10">Belum ada produk.</p>
          )}
        </div>
      </section>

      {/* ===== TESTIMONI ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Kata Pelanggan" title="Apa Kata Mereka?" center />
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-stone-50 rounded-xl p-6 border border-stone-100">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-stone-600 italic mb-4">“{t.text}”</p>
                <div>
                  <p className="font-semibold text-stone-800">{t.name}</p>
                  <p className="text-sm text-stone-500">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-green-700">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Siap Mulai Berkebun?</h2>
          <p className="text-green-100 mb-8">
            Konsultasikan kebutuhan bibit Anda langsung dengan tim kami via WhatsApp.
          </p>
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition"
          >
            Jelajahi Katalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}