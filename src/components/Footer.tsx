import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak Kami</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-300" />
                <span>0804-1-807-807</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-300" />
                <span>lostfound@garuda-indonesia.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-300" />
                <span>Bandara Soekarno-Hatta, Tangerang</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-blue-300 hover:text-white transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="text-blue-300 hover:text-white transition-colors">Syarat & Ketentuan</a></li>
              <li><a href="#" className="text-blue-300 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-blue-300 hover:text-white transition-colors">Bantuan</a></li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Jam Operasional</h3>
            <div className="space-y-2">
              <p className="text-blue-300">Senin - Jumat: 08:00 - 22:00</p>
              <p className="text-blue-300">Sabtu - Minggu: 08:00 - 20:00</p>
              <p className="text-sm text-blue-400 mt-4">
                Tim Lost & Found kami siap membantu Anda menemukan barang yang tertinggal.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-300">
          <p>&copy; 2025 PT Garuda Indonesia. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;