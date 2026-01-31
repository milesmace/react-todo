import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';

import { ToastContainer } from '@/containers';
import { router } from '@/routes';
import { useAuthStore } from '@/stores';

const App = () => {
  const { isInitialized, initializeAuth } = useAuthStore();

  // Initialize auth on app mount (attempts to refresh token from cookie)
  useEffect(() => {
    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, initializeAuth]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
};

export default App;
