import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProductStats } from '../../services/api';
import Loader from '../../components/ui/Loader';
import { FaBox, FaCheckCircle, FaTimesCircle, FaTags, FaPlus, FaList, FaArrowLeft, FaPhone } from 'react-icons/fa';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getProductStats();
        setStats(data.stats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-6 transition-colors"
      >
        <FaArrowLeft /> Back to Home
      </button>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400 mt-1">Manage your products and store</p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <FaPlus /> Add Product
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { icon: FaBox, label: 'Total Products', value: stats?.totalProducts || 0, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { icon: FaCheckCircle, label: 'In Stock', value: stats?.inStock || 0, color: 'text-green-400', bg: 'bg-green-500/10' },
          { icon: FaTimesCircle, label: 'Out of Stock', value: stats?.outOfStock || 0, color: 'text-red-400', bg: 'bg-red-500/10' },
          { icon: FaTags, label: 'Categories', value: stats?.categoryStats?.length || 0, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        ].map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-dark-800 rounded-xl border border-dark-700 p-6">
            <div className="flex items-center gap-4">
              <div className={`${bg} p-3 rounded-lg`}>
                <Icon className={`${color} text-xl`} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category breakdown */}
      {stats?.categoryStats?.length > 0 && (
        <div className="bg-dark-800 rounded-xl border border-dark-700 p-6 mb-10">
          <h2 className="text-xl font-semibold text-white mb-4">Products by Category</h2>
          <div className="space-y-3">
            {stats.categoryStats.map((cat) => (
              <div key={cat._id} className="flex items-center justify-between">
                <span className="text-gray-300">{cat._id}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-dark-700 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full"
                      style={{
                        width: `${(cat.count / stats.totalProducts) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-gray-400 text-sm w-8 text-right">{cat.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { to: '/admin/products', icon: FaList, label: 'Manage Products', desc: 'View, edit, and delete products' },
          { to: '/admin/products/new', icon: FaPlus, label: 'Add New Product', desc: 'Add a new product to your store' },
          { to: '/admin/categories', icon: FaTags, label: 'Manage Categories', desc: 'Add or remove categories' },
          { to: '/admin/contact-settings', icon: FaPhone, label: 'Contact Settings', desc: 'Update business contact info' },
        ].map(({ to, icon: Icon, label, desc }) => (
          <Link
            key={to}
            to={to}
            className="bg-dark-800 rounded-xl border border-dark-700 hover:border-primary-500/50 p-6 transition-all group"
          >
            <Icon className="text-primary-500 text-2xl mb-3 group-hover:text-primary-400" />
            <h3 className="text-white font-semibold group-hover:text-primary-400 transition-colors">
              {label}
            </h3>
            <p className="text-gray-500 text-sm mt-1">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
