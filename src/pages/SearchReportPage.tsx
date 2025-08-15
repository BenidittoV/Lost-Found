import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import { Search, AlertCircle, CheckCircle, Clock, Package, Phone, Mail, MapPin, Calendar } from 'lucide-react';

const SearchReportPage = () => {
  const { getReport, updateReportStatus } = useReports();
  const [reportNumber, setReportNumber] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!reportNumber.trim()) {
      setError('Nomor laporan harus diisi');
      return;
    }

    setIsSearching(true);
    
    // Simulate search delay
    setTimeout(() => {
      const report = getReport(reportNumber.trim());
      if (report) {
        setSearchResult(report);
      } else {
        setError('Laporan tidak ditemukan. Periksa kembali nomor laporan Anda.');
        setSearchResult(null);
      }
      setIsSearching(false);
    }, 500);
  };

  const handleClaim = () => {
    if (searchResult) {
      updateReportStatus(searchResult.reportNumber, 'claimed');
      setSearchResult({ ...searchResult, status: 'claimed' });
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'searching':
        return {
          icon: <Clock className="h-6 w-6 text-yellow-600" />,
          text: 'Sedang Dicari',
          color: 'text-yellow-700',
          bg: 'bg-yellow-50',
          border: 'border-yellow-200'
        };
      case 'found':
        return {
          icon: <CheckCircle className="h-6 w-6 text-green-600" />,
          text: 'Ditemukan',
          color: 'text-green-700',
          bg: 'bg-green-50',
          border: 'border-green-200'
        };
      case 'claimed':
        return {
          icon: <Package className="h-6 w-6 text-blue-600" />,
          text: 'Sudah Diambil',
          color: 'text-blue-700',
          bg: 'bg-blue-50',
          border: 'border-blue-200'
        };
      default:
        return {
          icon: <AlertCircle className="h-6 w-6 text-gray-600" />,
          text: 'Tidak Diketahui',
          color: 'text-gray-700',
          bg: 'bg-gray-50',
          border: 'border-gray-200'
        };
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search Form */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-8 py-6">
          <div className="flex items-center space-x-3">
            <Search className="h-8 w-8 text-white" />
            <div>
              <h1 className="text-2xl font-bold text-white">Cari Status Laporan</h1>
              <p className="text-green-100">Masukkan nomor laporan untuk melihat status barang hilang Anda</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nomor Laporan
              </label>
              <input
                type="text"
                value={reportNumber}
                onChange={(e) => setReportNumber(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="Contoh: LNF20250115-001"
              />
              {error && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {error}
                </p>
              )}
            </div>
            <div className="sm:self-end">
              <button
                type="submit"
                disabled={isSearching}
                className="w-full sm:w-auto px-8 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
              >
                {isSearching ? 'Mencari...' : 'Cari Laporan'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Search Result */}
      {searchResult && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-8">
            {/* Status Badge */}
            <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border ${getStatusConfig(searchResult.status).bg} ${getStatusConfig(searchResult.status).border} mb-6`}>
              {getStatusConfig(searchResult.status).icon}
              <span className={`font-semibold ${getStatusConfig(searchResult.status).color}`}>
                {getStatusConfig(searchResult.status).text}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Detail Laporan #{searchResult.reportNumber}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Report Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Laporan</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Tanggal Laporan</p>
                      <p className="font-medium">{searchResult.createdAt.toLocaleDateString('id-ID')}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Nama Penumpang</p>
                    <p className="font-medium">{searchResult.passengerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Nomor Tiket</p>
                    <p className="font-medium">{searchResult.ticketNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Kode Penerbangan</p>
                    <p className="font-medium">{searchResult.flightCode}</p>
                  </div>
                  {searchResult.seatNumber && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Nomor Kursi</p>
                      <p className="font-medium">{searchResult.seatNumber}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Item Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Barang</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Jenis Barang</p>
                    <p className="font-medium">{searchResult.itemType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Deskripsi</p>
                    <p className="font-medium">{searchResult.itemDescription}</p>
                  </div>
                  {searchResult.color && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Warna</p>
                      <p className="font-medium">{searchResult.color}</p>
                    </div>
                  )}
                  {searchResult.brand && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Merk</p>
                      <p className="font-medium">{searchResult.brand}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Lokasi Terakhir</p>
                    <p className="font-medium">{searchResult.lastSeenLocation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Tanggal & Waktu Kejadian</p>
                    <p className="font-medium">{searchResult.date} pukul {searchResult.time}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Kontak</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <span>{searchResult.contactEmail}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <span>{searchResult.contactPhone}</span>
                </div>
                {searchResult.address && (
                  <div className="flex items-start space-x-3 md:col-span-2">
                    <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                    <span>{searchResult.address}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Found Location */}
            {searchResult.foundLocation && (
              <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-2">Lokasi Ditemukan</h3>
                <p className="text-green-700">{searchResult.foundLocation}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              {searchResult.status === 'found' && (
                <button
                  onClick={handleClaim}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Konfirmasi Pengambilan
                </button>
              )}
              <Link
                to="/report"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-center transition-colors"
              >
                Buat Laporan Baru
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Butuh Bantuan?</h3>
        <p className="text-blue-700 mb-4">
          Jika Anda mengalami kesulitan atau tidak dapat menemukan laporan Anda, silakan hubungi tim Lost & Found kami.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-blue-600" />
            <span className="text-blue-800">0804-1-807-807</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 text-blue-600" />
            <span className="text-blue-800">lostfound@garuda-indonesia.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchReportPage;