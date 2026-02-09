const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    rate: {
      type: Number,
      required: [true, 'Rate/Price is required'],
      min: [0, 'Rate cannot be negative'],
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      enum: {
        values: ['kg', 'piece', 'ft', 'meter', 'bundle', 'ton'],
        message: '{VALUE} is not a valid unit',
      },
    },
    image: {
      type: String,
      default: '',
    },
    stockStatus: {
      type: String,
      enum: ['in_stock', 'out_of_stock'],
      default: 'in_stock',
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Update lastUpdated on every save
productSchema.pre('save', function (next) {
  this.lastUpdated = Date.now();
  next();
});

productSchema.pre('findOneAndUpdate', function (next) {
  this.set({ lastUpdated: Date.now() });
  next();
});

module.exports = mongoose.model('Product', productSchema);
