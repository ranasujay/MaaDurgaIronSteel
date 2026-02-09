import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts, deleteProduct, updateProduct } from '../../services/api';
import Loader from '../../components/ui/Loader';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus, FaToggleOn, FaToggleOff, FaArrowLeft } from 'react-icons/fa';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const { data } = await getProducts();
      setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error('Failed to delete product');
    }
  };

  const toggleStock = async (product) => {
    const newStatus = product.stockStatus === 'in_stock' ? 'out_of_stock' : 'in_stock';
    try {
      const formData = new FormData();
      formData.append('stockStatus', newStatus);
      await updateProduct(product._id, formData);
      toast.success(`Marked as ${newStatus === 'in_stock' ? 'In Stock' : 'Out of Stock'}`);
      setProducts((prev) =>
        prev.map((p) => (p._id === product._id ? { ...p, stockStatus: newStatus } : p))
      );
    } catch (err) {
      toast.error('Failed to update stock status');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate('/admin/dashboard')}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-6 transition-colors"
      >
        <FaArrowLeft /> Back to Dashboard
      </button>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Manage Products</h1>
          <p className="text-gray-400 mt-1">{products.length} total products</p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <FaPlus /> Add Product
        </Link>
      </div>

      {/* Table (Desktop) */}
      <div className="hidden md:block bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-dark-700/50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Rate</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-dark-700/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-dark-700 flex-shrink-0">
                      {product.image ? (
                        <img src={product.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">IMG</div>
                      )}
                    </div>
                    <span className="text-white font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400 text-sm">{product.category}</td>
                <td className="px-6 py-4">
                  <span className="text-primary-400 font-semibold">₹{product.rate}</span>
                  <span className="text-gray-500 text-sm">/{product.unit}</span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => toggleStock(product)} className="flex items-center gap-2">
                    {product.stockStatus === 'in_stock' ? (
                      <><FaToggleOn className="text-green-500 text-xl" /><span className="text-green-400 text-sm">In Stock</span></>
                    ) : (
                      <><FaToggleOff className="text-red-500 text-xl" /><span className="text-red-400 text-sm">Out</span></>
                    )}
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/admin/products/edit/${product._id}`}
                      className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      onClick={() => handleDelete(product._id, product.name)}
                      className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards (Mobile) */}
      <div className="md:hidden space-y-4">
        {products.map((product) => (
          <div key={product._id} className="bg-dark-800 rounded-xl border border-dark-700 p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-dark-700 flex-shrink-0">
                  {product.image ? (
                    <img src={product.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">IMG</div>
                  )}
                </div>
                <div>
                  <h3 className="text-white font-medium">{product.name}</h3>
                  <p className="text-gray-500 text-sm">{product.category}</p>
                </div>
              </div>
              <span className="text-primary-400 font-bold">₹{product.rate}/{product.unit}</span>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-dark-700">
              <button onClick={() => toggleStock(product)} className="flex items-center gap-2">
                {product.stockStatus === 'in_stock' ? (
                  <><FaToggleOn className="text-green-500 text-lg" /><span className="text-green-400 text-sm">In Stock</span></>
                ) : (
                  <><FaToggleOff className="text-red-500 text-lg" /><span className="text-red-400 text-sm">Out</span></>
                )}
              </button>
              <div className="flex items-center gap-2">
                <Link to={`/admin/products/edit/${product._id}`} className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"><FaEdit /></Link>
                <button onClick={() => handleDelete(product._id, product.name)} className="p-2 bg-red-500/10 text-red-400 rounded-lg"><FaTrash /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProducts;
