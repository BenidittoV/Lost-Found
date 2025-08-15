import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReports } from '../context/ReportContext';
import { FileText, CheckCircle, AlertCircle } from 'lucide-react';

const ReportFormPage = () => {
  const navigate = useNavigate();
  const { addReport } = useReports();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reportNumber, setReportNumber] = useState('');
  
  const [formData, setFormData] = useState({
    passengerName: '',
    ticketNumber: '',
    flightCode: '',
    itemType: '',
    itemDescription: '',
    color: '',
    brand: '',
    lastSeenLocation: '',
    seatNumber: '',
    date: '',
    time: '',
    contactEmail: '',
    contactPhone: '',
    address: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const itemTypes = [
    'Tas/Ransel', 'Dompet', 'Handphone', 'Laptop/Tablet', 'Headphone/Earphone',
    'Charger', 'Kacamata', 'Jam Tangan', 'Perhiasan', 'Pakaian', 
    'Buku/Majalah', 'Mainan Anak', 'Obat-obatan', 'Lainnya'
  ];

  const locations = [
    'Kursi Pesawat', 'Overhead Compartment', 'Seat Pocket', 'Toilet Pesawat',
    'Ruang Tunggu/Gate', 'Lounge', 'Check-in Counter', 'Baggage Claim',
    'Security Check', 'Boarding Bridge', 'Tidak Yakin'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.passengerName.trim()) newErrors.passengerName = 'Nama penumpang harus diisi';
    if (!formData.ticketNumber.trim()) newErrors.ticketNumber = 'Nomor tiket harus diisi';
    if (!formData.flightCode.trim()) newErrors.flightCode = 'Kode penerbangan harus diisi';
    if (!formData.itemType) newErrors.itemType = 'Jenis barang harus dipilih';
    if (!formData.itemDescription.trim()) newErrors.itemDescription = 'Deskripsi barang harus diisi';
    if (!formData.lastSeenLocation) newErrors.lastSeenLocation = 'Lokasi terakhir harus dipilih';
    if (!formData.date) newErrors.date = 'Tanggal harus diisi';
    if (!formData.time) newErrors.time = 'Waktu harus diisi';
    if (!formData.contactEmail.trim()) newErrors.contactEmail = 'Email harus diisi';
    if (!formData.contactPhone.trim()) newErrors.contactPhone = 'Nomor telepon harus diisi';

    if (formData.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Format email tidak valid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newReportNumber = addReport(formData);
    setReportNumber(newReportNumber);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Laporan Berhasil Dikirim!
          </h2>
          <p className="text-gray-600 mb-6">
            Nomor laporan Anda adalah:
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-2xl font-bold text-blue-600">{reportNumber}</p>
            <p className="text-sm text-blue-500 mt-1">Simpan nomor ini untuk melacak status laporan</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/search')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Lacak Status Laporan
            </button>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  passengerName: '', ticketNumber: '', flightCode: '', itemType: '',
                  itemDescription: '', color: '', brand: '', lastSeenLocation: '',
                  seatNumber: '', date: '', time: '', contactEmail: '', contactPhone: '', address: ''
                });
              }}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Buat Laporan Baru
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
          <div className="flex items-center space-x-3">
            <FileText className="h-8 w-8 text-white" />
            <div>
              <h1 className="text-2xl font-bold text-white">Laporan Barang Hilang</h1>
              <p className="text-blue-100">Isi formulir di bawah untuk melaporkan barang yang hilang</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Passenger Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Penumpang *
              </label>
              <input
                type="text"
                name="passengerName"
                value={formData.passengerName}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.passengerName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Masukkan nama lengkap"
              />
              {errors.passengerName && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.passengerName}
                </p>
              )}
            </div>

            {/* Ticket Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nomor Tiket *
              </label>
              <input
                type="text"
                name="ticketNumber"
                value={formData.ticketNumber}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.ticketNumber ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Contoh: 126-1234567890"
              />
              {errors.ticketNumber && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.ticketNumber}
                </p>
              )}
            </div>

            {/* Flight Code */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Kode Penerbangan *
              </label>
              <input
                type="text"
                name="flightCode"
                value={formData.flightCode}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.flightCode ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Contoh: GA-123"
              />
              {errors.flightCode && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.flightCode}
                </p>
              )}
            </div>

            {/* Seat Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nomor Kursi
              </label>
              <input
                type="text"
                name="seatNumber"
                value={formData.seatNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Contoh: 12A"
              />
            </div>

            {/* Item Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Jenis Barang *
              </label>
              <select
                name="itemType"
                value={formData.itemType}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.itemType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Pilih jenis barang</option>
                {itemTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.itemType && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.itemType}
                </p>
              )}
            </div>

            {/* Last Seen Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Lokasi Terakhir Terlihat *
              </label>
              <select
                name="lastSeenLocation"
                value={formData.lastSeenLocation}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.lastSeenLocation ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Pilih lokasi</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              {errors.lastSeenLocation && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.lastSeenLocation}
                </p>
              )}
            </div>

            {/* Color */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Warna
              </label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Contoh: Hitam, Biru, Merah"
              />
            </div>

            {/* Brand */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Merk/Brand
              </label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Contoh: Samsung, Apple, Nike"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tanggal Kejadian *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.date ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.date && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.date}
                </p>
              )}
            </div>

            {/* Time */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Waktu Kejadian *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.time ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.time && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.time}
                </p>
              )}
            </div>

            {/* Contact Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Kontak *
              </label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.contactEmail ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="contoh@email.com"
              />
              {errors.contactEmail && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.contactEmail}
                </p>
              )}
            </div>

            {/* Contact Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nomor Telepon *
              </label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.contactPhone ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="08xx-xxxx-xxxx"
              />
              {errors.contactPhone && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.contactPhone}
                </p>
              )}
            </div>
          </div>

          {/* Item Description */}
          <div className="mt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Deskripsi Detail Barang *
            </label>
            <textarea
              name="itemDescription"
              value={formData.itemDescription}
              onChange={handleChange}
              rows={4}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none ${
                errors.itemDescription ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Deskripsikan barang secara detail (ukuran, ciri khas, kondisi, dll)"
            />
            {errors.itemDescription && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.itemDescription}
              </p>
            )}
          </div>

          {/* Address (Optional) */}
          <div className="mt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Alamat (Opsional - untuk pengiriman)
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              placeholder="Alamat lengkap jika barang perlu dikirim"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Kirim Laporan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportFormPage;