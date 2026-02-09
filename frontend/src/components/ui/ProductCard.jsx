import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const isInStock = product.stockStatus === 'in_stock';

  return (
    <Link
      to={`/products/${product._id}`}
      className="group bg-dark-800 rounded-xl overflow-hidden border border-dark-700 hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10"
    >
      {/* Image */}
      <div className="relative h-48 bg-dark-700 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Stock Badge */}
        <span
          className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
            isInStock
              ? 'bg-green-600/90 text-white border border-green-500'
              : 'bg-red-600/90 text-white border border-red-500'
          }`}
        >
          {isInStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <span className="text-xs text-primary-400 font-medium uppercase tracking-wider">
          {product.category}
        </span>
        <h3 className="text-white font-semibold mt-1 group-hover:text-primary-400 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-2xl font-bold text-primary-500">₹{product.rate}</span>
          <span className="text-sm text-gray-400">/ {product.unit}</span>
        </div>
        <p className="text-gray-500 text-xs mt-2">
          Updated: {new Date(product.lastUpdated).toLocaleDateString('en-IN')}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
