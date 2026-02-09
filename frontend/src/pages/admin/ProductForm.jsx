import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProduct, getCategories } from '../../services/api';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaUpload } from 'react-icons/fa';

const ProductForm = () => {
  const { id } = useParams(); // If editing, id will be present
  const isEdit = !!id;
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const [form, setForm] = useState({
    name: '',
    category: '',
    description: '',
    rate: '',
    unit: 'kg',
    stockStatus: 'in_stock',
    image: null,
  });

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories))
      .catch(console.error);

    if (isEdit) {
      getProduct(id)
        .then((res) => {
          const p = res.data.product;
          setForm({
            name: p.name,
            category: p.category,
            description: p.description || '',
            rate: p.rate,
            unit: p.unit,
            stockStatus: p.stockStatus,
            image: null,
          });
          if (p.image) setImagePreview(p.image);
        })
        .catch(console.error);
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!form.name || !form.category || !form.rate || !form.unit) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (Number(form.rate) < 0) {
      toast.error('Rate cannot be negative');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('category', form.category);
      formData.append('description', form.description);
      formData.append('rate', form.rate);
      formData.append('unit', form.unit);
      formData.append('stockStatus', form.stockStatus);
      if (form.image) formData.append('image', form.image);

      if (isEdit) {
        await updateProduct(id, formData);
        toast.success('Product updated successfully');
      } else {
        await createProduct(formData);
        toast.success('Product created successfully');
      }

      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-6 transition-colors"
      >
        <FaArrowLeft /> Back
      </button>

      <div className="bg-dark-800 rounded-2xl border border-dark-700 p-8">
        <h1 className="text-2xl font-bold text-white mb-6">
          {isEdit ? 'Edit Product' : 'Add New Product'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Product Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. TMT Iron Rod 12mm"
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
              required
            />
          </div>

          {/* Category & Unit row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary-500 transition-colors"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Unit <span className="text-red-400">*</span>
              </label>
              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary-500 transition-colors"
                required
              >
                <option value="kg">Kilogram (kg)</option>
                <option value="piece">Piece</option>
                <option value="ft">Feet (ft)</option>
                <option value="meter">Meter</option>
                <option value="bundle">Bundle</option>
                <option value="ton">Ton</option>
              </select>
            </div>
          </div>

          {/* Rate & Stock Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Rate (₹) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                name="rate"
                value={form.rate}
                onChange={handleChange}
                placeholder="e.g. 58"
                min="0"
                step="0.01"
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Stock Status</label>
              <select
                name="stockStatus"
                value={form.stockStatus}
                onChange={handleChange}
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary-500 transition-colors"
              >
                <option value="in_stock">In Stock</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Brief description of the product..."
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Product Image</label>
            <div className="flex items-start gap-4">
              {imagePreview && (
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-dark-700 flex-shrink-0">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
              <label className="flex-1 border-2 border-dashed border-dark-600 hover:border-primary-500/50 rounded-lg p-6 text-center cursor-pointer transition-colors">
                <FaUpload className="text-gray-500 text-2xl mx-auto mb-2" />
                <span className="text-gray-400 text-sm">Click to upload image</span>
                <span className="block text-gray-600 text-xs mt-1">JPG, PNG, WebP — Max 5MB</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-600/50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors"
          >
            {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
