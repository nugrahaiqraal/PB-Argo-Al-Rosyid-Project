import { Leaf, Sprout, Users, Target, MapPin, Phone, Mail } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto mb-16">
        <div className="bg-green-700 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Leaf className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Tentang PB Agro Al Rosyid</h1>
        <p className="text-stone-600 text-lg leading-relaxed">
          Mitra terpercaya Anda dalam menyediakan bibit tanaman buah unggul, segar, dan siap tanam.
        </p>
      </section>

      {/* Cerita */}
      <section className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-50 rounded-2xl flex items-center justify-center">
          <Sprout className="w-32 h-32 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-stone-800 mb-4">Perjalanan Kami</h2>
          <p className="text-stone-600 leading-relaxed mb-4">
            Berawal dari usaha keluarga kecil di tahun 2015, PB Agro Al Rosyid tumbuh
            menjadi salah satu penyedia bibit tanaman buah terpercaya di Jawa Timur.
          </p>
          <p className="text-stone-600 leading-relaxed">
            Kami percaya bahwa setiap kebun impian berawal dari bibit yang berkualitas.
            Karena itu, kami hanya menyediakan bibit dari indukan pilihan yang telah
            terbukti produktif dan tahan penyakit.
          </p>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="grid md:grid-cols-2 gap-6 mb-16">
        <div className="bg-green-50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Target className="w-6 h-6 text-green-700" />
            <h3 className="text-xl font-bold text-stone-800">Visi</h3>
          </div>
          <p className="text-stone-600 leading-relaxed">
            Menjadi penyedia bibit buah unggul terdepan yang mendukung ketahanan pangan dan
            kesejahteraan petani Indonesia.
          </p>
        </div>
        <div className="bg-green-50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-6 h-6 text-green-700" />
            <h3 className="text-xl font-bold text-stone-800">Misi</h3>
          </div>
          <ul className="text-stone-600 leading-relaxed list-disc list-inside space-y-1">
            <li>Menyediakan bibit bersertifikat dan berkualitas unggul.</li>
            <li>Memberikan pelayanan dan konsultasi terbaik bagi pelanggan.</li>
            <li>Edukasi budidaya tanaman buah yang berkelanjutan.</li>
          </ul>
        </div>
      </section>

      {/* Kontak */}
      <section className="bg-stone-800 rounded-2xl p-8 md:p-12 text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Hubungi Kami</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-green-400" />
            <div>
              <p className="font-semibold mb-1">Alamat</p>
              <p className="text-sm text-stone-300">Jl. Raya Al Rosyid, Desa Sejahtera, Jawa Timur</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 mt-1 flex-shrink-0 text-green-400" />
            <div>
              <p className="font-semibold mb-1">Telepon/WA</p>
              <p className="text-sm text-stone-300">+62 812-3456-7890</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 mt-1 flex-shrink-0 text-green-400" />
            <div>
              <p className="font-semibold mb-1">Email</p>
              <p className="text-sm text-stone-300">info@pbagro.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}