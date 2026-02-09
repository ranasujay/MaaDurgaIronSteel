/**
 * Seed script – creates admin user and sample categories/products
 * Run: npm run seed
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@maadurga.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
    });
    console.log(`👤 Admin created: ${admin.email}`);

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Iron Rods', description: 'TMT bars and iron rods of all sizes' },
      { name: 'Pattis', description: 'Flat bars and pattis for construction' },
      { name: 'Shutter Plates', description: 'Shutter plates and MS plates' },
      { name: 'Pipes', description: 'GI pipes, MS pipes, PVC pipes' },
      { name: 'Steel Sheets', description: 'Steel and metal sheets' },
      { name: 'Hardware', description: 'Nuts, bolts, clamps and other hardware' },
    ]);
    console.log(`📁 ${categories.length} categories created`);

    // Create sample products
    const products = await Product.insertMany([
      {
        name: 'TMT Iron Rod 8mm',
        category: 'Iron Rods',
        description: 'High quality TMT bar 8mm for construction, Fe-500 grade',
        rate: 58,
        unit: 'kg',
        stockStatus: 'in_stock',
      },
      {
        name: 'TMT Iron Rod 12mm',
        category: 'Iron Rods',
        description: 'TMT bar 12mm Fe-500 grade, ideal for RCC work',
        rate: 56,
        unit: 'kg',
        stockStatus: 'in_stock',
      },
      {
        name: 'MS Flat Patti 25mm',
        category: 'Pattis',
        description: 'Mild steel flat bar 25mm x 3mm for grills and gates',
        rate: 62,
        unit: 'kg',
        stockStatus: 'in_stock',
      },
      {
        name: 'MS Shutter Plate 3mm',
        category: 'Shutter Plates',
        description: 'MS plate 3mm thickness for shutter and fabrication work',
        rate: 68,
        unit: 'kg',
        stockStatus: 'in_stock',
      },
      {
        name: 'GI Pipe 1 inch',
        category: 'Pipes',
        description: 'Galvanized iron pipe 1 inch, 6 meter length',
        rate: 350,
        unit: 'piece',
        stockStatus: 'in_stock',
      },
      {
        name: 'MS Pipe 2 inch',
        category: 'Pipes',
        description: 'Mild steel round pipe 2 inch diameter',
        rate: 520,
        unit: 'piece',
        stockStatus: 'in_stock',
      },
      {
        name: 'GP Sheet 24 Gauge',
        category: 'Steel Sheets',
        description: 'Galvanized plain sheet 24 gauge for roofing',
        rate: 75,
        unit: 'kg',
        stockStatus: 'in_stock',
      },
      {
        name: 'Nut-Bolt Set 10mm',
        category: 'Hardware',
        description: 'MS nut and bolt set 10mm x 50mm',
        rate: 8,
        unit: 'piece',
        stockStatus: 'in_stock',
      },
      {
        name: 'TMT Iron Rod 16mm',
        category: 'Iron Rods',
        description: 'TMT bar 16mm Fe-500D grade for heavy construction',
        rate: 55,
        unit: 'kg',
        stockStatus: 'out_of_stock',
      },
      {
        name: 'Binding Wire',
        category: 'Hardware',
        description: 'GI binding wire for tying reinforcement bars',
        rate: 72,
        unit: 'kg',
        stockStatus: 'in_stock',
      },
    ]);
    console.log(`📦 ${products.length} products created`);

    console.log('\n🎉 Seed completed successfully!');
    console.log(`\n📧 Admin Login:\n   Email: ${process.env.ADMIN_EMAIL}\n   Password: ${process.env.ADMIN_PASSWORD}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seedData();
