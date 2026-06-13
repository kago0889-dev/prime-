import { Navigate, useLocation } from 'react-router-dom';
import useStore from '../../store/useStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, currentUser } = useStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && currentUser?.email !== 'dantonkago254@gmail.com') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
