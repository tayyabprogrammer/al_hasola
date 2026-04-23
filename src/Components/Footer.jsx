import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          <div>
            <h3 className="text-xl font-bold mb-3">🌐 AL-Haosla</h3>
            <p className="text-gray-400 text-sm">Halal & Legal Recruitment</p>
            <p className="text-yellow-400 text-xs mt-2 font-bold">✅ BEOE License No. 5009</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white text-sm">Home</Link>
              <Link to="/about" className="block text-gray-400 hover:text-white text-sm">About</Link>
              <Link to="/jobs" className="block text-gray-400 hover:text-white text-sm">Jobs</Link>
              <Link to="/contact" className="block text-gray-400 hover:text-white text-sm">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <p className="text-gray-400 text-sm">📞 +92 331 9866709</p>
            <p className="text-gray-400 text-sm">💬 WhatsApp: +92 331 9866709</p>
            <p className="text-gray-400 text-sm">📧 info@alhaosla.com</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Follow Us</h4>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-white text-2xl">📘</a>
              <a href="#" className="text-gray-400 hover:text-white text-2xl">📸</a>
              <a href="#" className="text-gray-400 hover:text-white text-2xl">💼</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-4 text-center text-gray-500 text-xs">
          <p>&copy; 2025 AL-Haosla International. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;