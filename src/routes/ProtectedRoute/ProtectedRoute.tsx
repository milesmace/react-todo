import { Navigate, Outlet } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { useAuthStore } from '@/stores';

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading, isInitialized } = useAuthStore();

  // Show loading while checking authentication or refreshing token
  if (isLoading || !isInitialized) {
    return <div>Loading...</div>;
  }

  // Redirect to login if not authenticated (after checking refresh token)
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} />;
  }

  return <Outlet />;
};
