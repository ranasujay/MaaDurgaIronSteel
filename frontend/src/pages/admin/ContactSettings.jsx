import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSettings, updateSettings } from '../../services/api';
import toast from 'react-hot-toast';
import Loader from '../../components/ui/Loader';
import { FaArrowLeft, FaSave } from 'react-icons/fa';

const ContactSettings = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    phone1: '',
    phone2: '',
    whatsapp: '',
    email: '',
    address: '',
    workingHours: '',
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await getSettings();
        setForm(data.settings);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.phone1 || !form.email) {
      toast.error('Phone and email are required');
      return;
    }

    setSaving(true);
    try {
      await updateSettings(form);
      toast.success('Contact settings updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate('/admin/dashboard')}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-6 transition-colors"
      >
        <FaArrowLeft /> Back to Dashboard
      </button>

      <div className="bg-dark-800 rounded-2xl border border-dark-700 p-8">
        <h1 className="text-2xl font-bold text-white mb-2">Contact Settings</h1>
        <p className="text-gray-400 mb-8">Manage your business contact information displayed on the website</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Phone Numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Primary Phone <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="phone1"
                value={form.phone1}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Secondary Phone</label>
              <input
                type="text"
                name="phone2"
                value={form.phone2}
                onChange={handleChange}
                placeholder="+91 98765 43211"
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
          </div>

          {/* WhatsApp & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                WhatsApp Number (with country code)
              </label>
              <input
                type="text"
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                placeholder="919876543210"
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
              />
              <p className="text-xs text-gray-500 mt-1">Format: Country code + number (no +, spaces, or dashes)</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="info@maadurgairon.com"
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Business Address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              rows={4}
              placeholder="Enter your full business address..."
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
            />
          </div>

          {/* Working Hours */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Working Hours</label>
            <textarea
              name="workingHours"
              value={form.workingHours}
              onChange={handleChange}
              rows={3}
              placeholder="Monday - Saturday: 8:00 AM - 7:00 PM..."
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
            />
          </div>

          {/* Info Box */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <p className="text-blue-300 text-sm">
              💡 <strong>Note:</strong> These changes will be reflected on the Contact page and Footer immediately after saving.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-600/50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors"
          >
            <FaSave /> {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactSettings;
