import { useEffect, useState } from 'react';
import { getSettings } from '../../services/api';
import { FaHardHat, FaPhone, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    getSettings()
      .then((res) => setSettings(res.data.settings))
      .catch(console.error);
  }, []);

  return (
    <footer className="bg-dark-800 border-t border-dark-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaHardHat className="text-primary-500 text-2xl" />
              <span className="text-xl font-bold text-white">
                Maa Durga <span className="text-primary-500">Iron & Steel</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted supplier for quality construction materials. Iron rods, pipes,
              steel sheets, shutter plates and all hardware needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-gray-400 hover:text-primary-400 transition-colors">Home</a></li>
              <li><a href="/products" className="text-gray-400 hover:text-primary-400 transition-colors">Products</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-primary-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <FaPhone className="text-primary-500" />
                <span>{settings?.phone1 || '+91 98765 43210'}</span>
              </li>
              <li className="flex items-center gap-2">
                <FaWhatsapp className="text-green-500" />
                <a href={`https://wa.me/${settings?.whatsapp || '919876543210'}`} className="hover:text-green-400 transition-colors">
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-primary-500 mt-0.5" />
                <span className="whitespace-pre-line">{settings?.address || 'Near Main Market, Durgapur,\\nWest Bengal, India'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Maa Durga Iron & Steel. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
