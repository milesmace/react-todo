import { Navigate, Outlet } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { useAuthStore } from '@/stores';

export const PublicRoute = () => {
  const { isAuthenticated, isLoading, isInitialized } = useAuthStore();

  // Show loading while checking authentication or refreshing token
  if (isLoading || !isInitialized) {
    return <div>Loading...</div>;
  }

  // Redirect to home if already authenticated (after checking refresh token)
  if (isAuthenticated) {
    return <Navigate to={ROUTES.HOME} />;
  }

  return <Outlet />;
};
