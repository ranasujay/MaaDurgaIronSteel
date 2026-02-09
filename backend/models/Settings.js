const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    phone1: { type: String, default: '+91 98765 43210' },
    phone2: { type: String, default: '+91 98765 43211' },
    whatsapp: { type: String, default: '919876543210' },
    email: { type: String, default: 'info@maadurgairon.com' },
    address: { type: String, default: 'Near Main Market, Station Road\nDurgapur, West Bengal - 713201\nIndia' },
    workingHours: { type: String, default: 'Monday - Saturday: 8:00 AM - 7:00 PM\nSunday: 9:00 AM - 2:00 PM' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
