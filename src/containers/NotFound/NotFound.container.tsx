import { Link } from 'react-router-dom';

import { ROUTES } from '@/constants';

export const NotFound = () => (
  <div className="flex h-screen flex-col items-center justify-center">
    <h1 className="text-4xl font-bold">404</h1>
    <p className="text-lg">Page not found</p>
    <Link to={ROUTES.HOME} className="btn btn-primary mt-4">
      Go to home
    </Link>
  </div>
);
