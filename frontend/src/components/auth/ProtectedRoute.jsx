import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from '../ui/Loader';

const ProtectedRoute = ({ children }) => {
  const { isAdmin, loading } = useAuth();

  if (loading) return <Loader />;
  if (!isAdmin) return <Navigate to="/admin/login" replace />;

  return children;
};

export default ProtectedRoute;
