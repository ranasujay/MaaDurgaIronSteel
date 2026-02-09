import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct, getSettings } from '../services/api';
import Loader from '../components/ui/Loader';
import { FaArrowLeft, FaWhatsapp } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, settingsRes] = await Promise.all([
          getProduct(id),
          getSettings(),
        ]);
        setProduct(prodRes.data.product);
        setSettings(settingsRes.data.settings);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <Loader />;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl text-white mb-4">Product not found</h2>
        <Link to="/products" className="text-primary-400 hover:text-primary-300">
          ← Back to Products
        </Link>
      </div>
    );
  }

  const isInStock = product.stockStatus === 'in_stock';
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in "${product.name}" priced at ₹${product.rate}/${product.unit}. Is it available?`
  );
  const whatsappNumber = settings?.whatsapp || '919876543210';

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-8 transition-colors"
      >
        <FaArrowLeft /> Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-dark-800 rounded-2xl overflow-hidden border border-dark-700 h-80 lg:h-[450px]">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="text-xs text-primary-400 font-medium uppercase tracking-widest">
            {product.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2">{product.name}</h1>

          <div className="flex items-baseline gap-2 mt-4">
            <span className="text-4xl font-extrabold text-primary-500">₹{product.rate}</span>
            <span className="text-lg text-gray-400">per {product.unit}</span>
          </div>

          <span
            className={`inline-block mt-4 px-3 py-1 rounded-full text-sm font-semibold ${
              isInStock
                ? 'bg-green-600 text-white border border-green-500'
                : 'bg-red-600 text-white border border-red-500'
            }`}
          >
            {isInStock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>

          <div className="mt-6">
            <h3 className="text-white font-semibold mb-2">Description</h3>
            <p className="text-gray-400 leading-relaxed">
              {product.description || 'No description available for this product.'}
            </p>
          </div>

          <div className="mt-6 p-4 bg-dark-800 rounded-xl border border-dark-700">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Category</span>
                <p className="text-white font-medium">{product.category}</p>
              </div>
              <div>
                <span className="text-gray-500">Unit</span>
                <p className="text-white font-medium">{product.unit}</p>
              </div>
              <div>
                <span className="text-gray-500">Last Updated</span>
                <p className="text-white font-medium">
                  {new Date(product.lastUpdated).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Status</span>
                <p className={`font-medium ${isInStock ? 'text-green-400' : 'text-red-400'}`}>
                  {isInStock ? 'Available' : 'Unavailable'}
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp Enquiry */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <FaWhatsapp size={20} /> Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
