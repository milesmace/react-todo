import { createBrowserRouter } from 'react-router-dom';

import { ROUTES } from '@/constants';
import { HomePage, LoginPage, RegisterPage } from '@/pages';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <HomePage />,
  },
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.REGISTER,
    element: <RegisterPage />,
  },
]);
