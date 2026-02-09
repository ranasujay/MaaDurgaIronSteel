import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ui/ProductCard';
import Loader from '../components/ui/Loader';
import { FaArrowRight, FaShieldAlt, FaTruck, FaRupeeSign } from 'react-icons/fa';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          getProducts({ stockStatus: 'in_stock' }),
          getCategories(),
        ]);
        setFeaturedProducts(prodRes.data.products.slice(0, 6));
        setCategories(catRes.data.categories);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23f9a825%22%20fill-opacity%3D%220.04%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 lg:py-36 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Quality{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Construction Materials
              </span>
              <br />
              at Best Prices
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
              Maa Durga Iron & Steel — your trusted supplier for iron rods, pipes, steel sheets,
              shutter plates and all construction hardware. Fresh rates updated daily.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
              >
                View Products <FaArrowRight />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-gray-600 hover:border-primary-500 text-gray-300 hover:text-primary-400 font-semibold px-8 py-3 rounded-xl transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-16 bg-dark-800/50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { icon: FaRupeeSign, title: 'Best Market Rates', desc: 'Competitive wholesale and retail prices updated daily' },
            { icon: FaShieldAlt, title: 'Quality Guaranteed', desc: 'ISI certified materials from top brands' },
            { icon: FaTruck, title: 'Fast Delivery', desc: 'Quick delivery to your construction site' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4 p-6 rounded-xl bg-dark-800 border border-dark-700">
              <div className="bg-primary-500/10 p-3 rounded-lg">
                <Icon className="text-primary-500 text-xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold">{title}</h3>
                <p className="text-gray-400 text-sm mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-10">Our Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="bg-dark-800 border border-dark-700 hover:border-primary-500/50 rounded-xl p-5 text-center transition-all hover:shadow-lg hover:shadow-primary-500/5 group"
              >
                <span className="text-white font-medium group-hover:text-primary-400 transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-dark-800/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-white">Latest Products</h2>
            <Link to="/products" className="text-primary-400 hover:text-primary-300 flex items-center gap-1 text-sm font-medium">
              View All <FaArrowRight />
            </Link>
          </div>
          {loading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
