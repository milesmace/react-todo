import { Link } from 'react-router-dom';

import { ROUTES } from '@/constants';

export const HomePage = () => (
  <div className="bg-base-200 flex min-h-screen items-center justify-center px-4">
    <div className="text-center">
      <h1 className="mb-4 text-4xl font-bold">Welcome</h1>
      <p className="text-base-content/70 mb-8">
        Form Builder Demo — Built with React Hook Form + Zod
      </p>
      <div className="flex justify-center gap-4">
        <Link to={ROUTES.LOGIN} className="btn btn-primary">
          Sign In
        </Link>
        <Link to={ROUTES.REGISTER} className="btn btn-outline">
          Sign Up
        </Link>
      </div>
    </div>
  </div>
);
