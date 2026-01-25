import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { FormBuilder } from '@/components/forms';
import { FormMessage } from '@/components/forms/utils';
import { ROUTES } from '@/constants';

import {
  loginSchema,
  LOGIN_DEFAULT_VALUES,
  LOGIN_FIELDS,
  type LoginFormData,
} from './loginForm.constants';

export const LoginContainer = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      console.log('Login data:', data);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // On success, navigate to dashboard or home
      navigate(ROUTES.HOME);
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title mb-4 text-2xl">Sign In</h2>
        <p className="text-base-content/70 mb-6">
          Welcome back! Please enter your credentials.
        </p>

        {error && <FormMessage type="error" message={error} />}

        <FormBuilder<LoginFormData>
          schema={loginSchema}
          fields={LOGIN_FIELDS}
          onSubmit={handleLogin}
          defaultValues={LOGIN_DEFAULT_VALUES}
          isLoading={isLoading}
          mode="onTouched"
          submitLabel="Sign In"
          submitPosition="full"
        />

        <div className="divider">OR</div>

        <p className="text-base-content/70 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.REGISTER} className="link link-primary">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};
