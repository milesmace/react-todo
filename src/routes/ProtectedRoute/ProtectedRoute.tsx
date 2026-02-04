import { Navigate, Outlet } from 'react-router-dom';

import { FullPageLoader } from '@/components/loaders';
import { ROUTES } from '@/constants';
import { useAuthStore } from '@/stores';

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading, isInitialized } = useAuthStore();

  // Show loading while checking authentication or refreshing token
  if (isLoading || !isInitialized) {
    return <FullPageLoader />;
  }

  // Redirect to login if not authenticated (after checking refresh token)
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} />;
  }

  return <Outlet />;
};
