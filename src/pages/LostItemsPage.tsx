import React, { useState, useEffect } from 'react';
import { Package, MapPin, Calendar, Filter, Search } from 'lucide-react';

interface LostItem {
  id: string;
  type: string;
  description: string;
  color: string;
  location: string;
  foundDate: string;
  image: string;
  category: string;
}

const LostItemsPage = () => {
  const [lostItems, setLostItems] = useState<LostItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<LostItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'all', 'Elektronik', 'Tas & Dompet', 'Pakaian & Aksesoris', 
    'Dokumen', 'Mainan & Buku', 'Lainnya'
  ];

  const locations = [
    'all', 'Kursi Pesawat', 'Overhead Compartment', 'Ruang Tunggu',
    'Lounge', 'Check-in Counter', 'Baggage Claim', 'Security Check'
  ];

  useEffect(() => {
    // Mock data for demonstration
    const mockItems: LostItem[] = [
      {
        id: '1',
        type: 'iPhone 14 Pro',
        description: 'iPhone 14 Pro warna hitam dengan case bening',
        color: 'Hitam',
        location: 'Kursi Pesawat - 12A',
        foundDate: '2025-01-14',
        image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Elektronik'
      },
      {
        id: '2',
        type: 'Tas Ransel Nike',
        description: 'Tas ransel Nike warna hitam dengan logo putih',
        color: 'Hitam',
        location: 'Overhead Compartment',
        foundDate: '2025-01-13',
        image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Tas & Dompet'
      },
      {
        id: '3',
        type: 'Dompet Kulit',
        description: 'Dompet kulit coklat dengan kartu identitas',
        color: 'Coklat',
        location: 'Ruang Tunggu Gate 7',
        foundDate: '2025-01-13',
        image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Tas & Dompet'
      },
      {
        id: '4',
        type: 'Headphone Sony',
        description: 'Headphone Sony wireless warna putih',
        color: 'Putih',
        location: 'Kursi Pesawat - 8C',
        foundDate: '2025-01-12',
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Elektronik'
      },
      {
        id: '5',
        type: 'Kacamata Rayban',
        description: 'Kacamata hitam Rayban dengan case',
        color: 'Hitam',
        location: 'Lounge Executive',
        foundDate: '2025-01-12',
        image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Pakaian & Aksesoris'
      },
      {
        id: '6',
        type: 'Charger MacBook',
        description: 'Charger MacBook Pro 60W dengan kabel USB-C',
        color: 'Putih',
        location: 'Check-in Counter',
        foundDate: '2025-01-11',
        image: 'https://images.pexels.com/photos/163117/keyboard-mobile-phone-adapter-cable-163117.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Elektronik'
      },
      {
        id: '7',
        type: 'Jam Tangan Casio',
        description: 'Jam tangan Casio digital hitam',
        color: 'Hitam',
        location: 'Security Check',
        foundDate: '2025-01-11',
        image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Pakaian & Aksesoris'
      },
      {
        id: '8',
        type: 'Buku Novel',
        description: 'Buku novel "Laskar Pelangi" dengan bookmark',
        color: 'Biru',
        location: 'Kursi Pesawat - 15F',
        foundDate: '2025-01-10',
        image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=300',
        category: 'Mainan & Buku'
      }
    ];

    setLostItems(mockItems);
    setFilteredItems(mockItems);
  }, []);

  useEffect(() => {
    let filtered = lostItems;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by location
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(item => item.location.includes(selectedLocation));
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.color.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  }, [lostItems, selectedCategory, selectedLocation, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedLocation('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Barang Tertinggal
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Daftar barang yang ditemukan di pesawat dan fasilitas bandara. 
          Cek apakah barang Anda ada di sini.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filter & Pencarian
          </h2>
          <button
            onClick={resetFilters}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Reset Filter
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pencarian
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Cari barang..."
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kategori
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'all' ? 'Semua Kategori' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lokasi
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location === 'all' ? 'Semua Lokasi' : location}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Menampilkan {filteredItems.length} dari {lostItems.length} barang
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="aspect-w-16 aspect-h-12">
              <img
                src={item.image}
                alt={item.type}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900">{item.type}</h3>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  {item.category}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                {item.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-500">
                  <Package className="h-4 w-4 mr-2" />
                  Warna: {item.color}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="h-4 w-4 mr-2" />
                  {item.location}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="h-4 w-4 mr-2" />
                  Ditemukan: {new Date(item.foundDate).toLocaleDateString('id-ID')}
                </div>
              </div>

              <div className="mt-6">
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Klaim Barang Ini
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Tidak Ada Barang Ditemukan
          </h3>
          <p className="text-gray-600 mb-4">
            Coba ubah filter pencarian atau kata kunci Anda
          </p>
          <button
            onClick={resetFilters}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* Contact Information */}
      <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl text-white p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Tidak Menemukan Barang Anda?</h2>
          <p className="text-purple-100 mb-6">
            Hubungi tim Lost & Found kami atau buat laporan barang hilang
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0804-1-807-807"
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Hubungi: 0804-1-807-807
            </a>
            <a
              href="/report"
              className="bg-purple-800 hover:bg-purple-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Buat Laporan Baru
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LostItemsPage;