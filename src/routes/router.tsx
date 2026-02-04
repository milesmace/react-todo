import { createBrowserRouter } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { PrivateLayout } from '@/layouts';
import { HomePage, LoginPage, NotFoundPage, RegisterPage } from '@/pages';

import { OpenRoute } from './OpenRoute';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';

export const router = createBrowserRouter([
  // Open routes
  {
    element: <OpenRoute />,
    children: [
      {
        path: ROUTES.NOT_FOUND,
        element: <NotFoundPage />,
      },
    ],
  },

  // Public routes
  {
    element: <PublicRoute />,
    children: [
      {
        path: ROUTES.LOGIN,
        element: <LoginPage />,
      },
      {
        path: ROUTES.REGISTER,
        element: <RegisterPage />,
      },
    ],
  },

  // Protected routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <PrivateLayout />,
        children: [
          {
            path: ROUTES.HOME,
            element: <HomePage />,
          },
        ],
      },
    ],
  },
]);
