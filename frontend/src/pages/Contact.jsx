import { useEffect, useState } from 'react';
import { getSettings } from '../services/api';
import Loader from '../components/ui/Loader';
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await getSettings();
        setSettings(data.settings);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Contact Us</h1>
      <p className="text-gray-400 mb-10">Get in touch for wholesale/retail enquiries and rate information</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact Details */}
        <div className="space-y-6">
          <div className="bg-dark-800 rounded-xl border border-dark-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Business Information</h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-primary-500/10 p-3 rounded-lg">
                  <FaPhone className="text-primary-500" />
                </div>
                <div>
                  <h3 className="text-white font-medium">Phone</h3>
                  <p className="text-gray-400">{settings?.phone1}</p>
                  {settings?.phone2 && <p className="text-gray-400">{settings.phone2}</p>}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500/10 p-3 rounded-lg">
                  <FaWhatsapp className="text-green-500" />
                </div>
                <div>
                  <h3 className="text-white font-medium">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${settings?.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 hover:text-green-300 transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-500/10 p-3 rounded-lg">
                  <FaEnvelope className="text-blue-500" />
                </div>
                <div>
                  <h3 className="text-white font-medium">Email</h3>
                  <p className="text-gray-400">{settings?.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-500/10 p-3 rounded-lg">
                  <FaMapMarkerAlt className="text-primary-500" />
                </div>
                <div>
                  <h3 className="text-white font-medium">Address</h3>
                  <p className="text-gray-400 whitespace-pre-line">
                    {settings?.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-purple-500/10 p-3 rounded-lg">
                  <FaClock className="text-purple-500" />
                </div>
                <div>
                  <h3 className="text-white font-medium">Working Hours</h3>
                  <p className="text-gray-400 whitespace-pre-line">{settings?.workingHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map / CTA Section */}
        <div className="space-y-6">
          <div className="bg-dark-800 rounded-xl border border-dark-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Quick Enquiry</h2>
            <p className="text-gray-400 mb-6">
              For instant rate enquiries or bulk orders, reach us directly via WhatsApp.
              We respond within minutes during business hours.
            </p>
            <a
              href={`https://wa.me/${settings?.whatsapp}?text=Hi%2C%20I%20want%20to%20enquire%20about%20your%20products%20and%20rates.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <FaWhatsapp size={20} /> Send WhatsApp Message
            </a>
          </div>

          <div className="bg-dark-800 rounded-xl border border-dark-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">We Deal In</h2>
            <div className="flex flex-wrap gap-2">
              {[
                'TMT Bars', 'Iron Rods', 'MS Pipes', 'GI Pipes', 'Steel Sheets',
                'Shutter Plates', 'Flat Patti', 'Angle Iron', 'Binding Wire',
                'Nuts & Bolts', 'Clamps', 'Channels', 'Beams',
              ].map((item) => (
                <span
                  key={item}
                  className="bg-dark-700 text-gray-300 px-3 py-1.5 rounded-lg text-sm border border-dark-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-2">Bulk Orders Welcome!</h2>
            <p className="text-primary-100 text-sm">
              We offer special discounts for contractors, builders, and bulk buyers.
              Contact us for wholesale pricing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
