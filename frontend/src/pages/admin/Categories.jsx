import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../services/api';
import Loader from '../../components/ui/Loader';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus, FaTimes, FaCheck, FaArrowLeft } from 'react-icons/fa';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const { data } = await getCategories();
      setCategories(data.categories);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return toast.error('Category name is required');
    try {
      await createCategory({ name: newName.trim(), description: newDesc.trim() });
      toast.success('Category added');
      setNewName('');
      setNewDesc('');
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    }
  };

  const startEdit = (cat) => {
    setEditId(cat._id);
    setEditName(cat.name);
    setEditDesc(cat.description || '');
  };

  const handleUpdate = async () => {
    if (!editName.trim()) return toast.error('Name is required');
    try {
      await updateCategory(editId, { name: editName.trim(), description: editDesc.trim() });
      toast.success('Category updated');
      setEditId(null);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await deleteCategory(id);
      toast.success('Category deleted');
      fetchCategories();
    } catch (err) {
      toast.error('Failed to delete');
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

      <h1 className="text-3xl font-bold text-white mb-2">Manage Categories</h1>
      <p className="text-gray-400 mb-8">Add, edit, or delete product categories</p>

      {/* Add Form */}
      <form onSubmit={handleAdd} className="bg-dark-800 rounded-xl border border-dark-700 p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Add New Category</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Category name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="flex-1 bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="flex-1 bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            <FaPlus /> Add
          </button>
        </div>
      </form>

      {/* Category List */}
      <div className="space-y-3">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="bg-dark-800 rounded-xl border border-dark-700 px-6 py-4 flex items-center justify-between gap-4"
          >
            {editId === cat._id ? (
              <div className="flex-1 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary-500"
                />
                <input
                  type="text"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  placeholder="Description"
                  className="flex-1 bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                />
              </div>
            ) : (
              <div>
                <span className="text-white font-medium">{cat.name}</span>
                {cat.description && (
                  <p className="text-gray-500 text-sm">{cat.description}</p>
                )}
              </div>
            )}

            <div className="flex items-center gap-2">
              {editId === cat._id ? (
                <>
                  <button onClick={handleUpdate} className="p-2 bg-green-500/10 text-green-400 hover:bg-green-500/20 rounded-lg">
                    <FaCheck />
                  </button>
                  <button onClick={() => setEditId(null)} className="p-2 bg-gray-500/10 text-gray-400 hover:bg-gray-500/20 rounded-lg">
                    <FaTimes />
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(cat)} className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(cat._id, cat.name)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg">
                    <FaTrash />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
