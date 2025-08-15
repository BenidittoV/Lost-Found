import React from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, Package, ArrowRight, Shield, Clock, Users } from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      title: 'Lapor Barang Hilang',
      description: 'Laporkan barang yang tertinggal atau hilang dengan mudah dan cepat',
      link: '/report',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      icon: <Search className="h-8 w-8 text-green-600" />,
      title: 'Cek Status Laporan',
      description: 'Pantau status pencarian barang hilang Anda secara real-time',
      link: '/search',
      color: 'bg-green-50 border-green-200'
    },
    {
      icon: <Package className="h-8 w-8 text-purple-600" />,
      title: 'Barang Tertinggal',
      description: 'Lihat daftar barang yang ditemukan di pesawat dan bandara',
      link: '/lost-items',
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  const stats = [
    { icon: <Shield className="h-6 w-6" />, number: '98%', label: 'Tingkat Keberhasilan' },
    { icon: <Clock className="h-6 w-6" />, number: '24/7', label: 'Layanan Tersedia' },
    { icon: <Users className="h-6 w-6" />, number: '10,000+', label: 'Penumpang Terbantu' },
  ];

  return (
    <div>
      {/* Hero Section (Full-screen, balanced typography) */}
<section className="relative min-h-[80vh] md:min-h-screen text-white overflow-hidden">
  {/* Background Image */}
  <img
    src="https://images.pexels.com/photos/1058959/pexels-photo-1058959.jpeg"
    alt="Airport baggage carts on the tarmac"
    className="absolute inset-0 w-full h-full object-cover object-center"
    loading="eager"
  />
  {/* Dark overlay + subtle gradient for better contrast */}
  <div className="absolute inset-0 bg-black/45"></div>
  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="min-h-[80vh] md:min-h-screen grid place-items-center">
      <div className="text-center md:text-left md:max-w-3xl lg:max-w-4xl">
        <h1
          className="font-bold tracking-tight [text-shadow:0_2px_16px_rgba(0,0,0,.35)]
                     text-[clamp(2.25rem,5.2vw,4.5rem)] leading-tight"
        >
          Lost &amp; Found
        </h1>

        <p
          className="mt-2 font-medium text-blue-100
                     text-[clamp(1.125rem,2.2vw,1.75rem)]"
        >
          PT Garuda Indonesia
        </p>

        <p
          className="mt-5 text-blue-100/90 leading-relaxed text-pretty
                     text-[clamp(1rem,1.6vw,1.25rem)]"
        >
          Lapor barang hilang, cek status laporan, dan lihat daftar barang
          tertinggal di pesawat
        </p>

        <Link
          to="/report"
          className="mt-8 inline-flex items-center
                     px-6 md:px-8 py-3 md:py-4 rounded-lg
                     text-base md:text-lg font-semibold
                     bg-red-600 hover:bg-red-700 transition-all
                     shadow-lg hover:shadow-xl"
        >
          Laporkan Sekarang
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
    </div>
  </div>
</section>


      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <div className="text-blue-600">{stat.icon}</div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Sistem terpadu untuk membantu Anda menemukan dan melacak barang yang tertinggal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className={`block p-8 rounded-xl border-2 ${feature.color} hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6 shadow-lg">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-6 inline-flex items-center text-sm font-semibold text-blue-600">
                    Pelajari Lebih Lanjut
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cara Kerja
            </h2>
            <p className="text-xl text-gray-600">
              Proses mudah dalam 3 langkah sederhana
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full font-bold text-xl mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Laporkan</h3>
              <p className="text-gray-600">
                Isi formulir laporan dengan detail barang yang hilang atau tertinggal
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full font-bold text-xl mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Lacak</h3>
              <p className="text-gray-600">
                Gunakan nomor laporan untuk memantau status pencarian barang Anda
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full font-bold text-xl mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Ambil</h3>
              <p className="text-gray-600">
                Setelah ditemukan, konfirmasi dan ambil barang Anda di lokasi yang ditentukan
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
