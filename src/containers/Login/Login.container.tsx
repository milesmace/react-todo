import { Link, useNavigate } from 'react-router-dom';

import { FormBuilder } from '@/components/forms';
import { FormMessage } from '@/components/forms/utils';
import { ROUTES } from '@/constants';
import { useLogin } from '@/hooks';

import {
  loginSchema,
  LOGIN_DEFAULT_VALUES,
  LOGIN_FIELDS,
  type LoginFormData,
} from './loginForm.constants';

export const LoginContainer = () => {
  const navigate = useNavigate();
  const { mutate: login, isPending, error } = useLogin();

  const handleLogin = (data: LoginFormData) => {
    login(data, {
      onSuccess: () => {
        navigate(ROUTES.HOME);
      },
    });
  };

  const errorMessage =
    error?.response?.data?.detail || 'Invalid email or password.';

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title mb-4 text-2xl">Sign In</h2>
        <p className="text-base-content/70 mb-6">
          Welcome back! Please enter your credentials.
        </p>

        {error && <FormMessage type="error" message={errorMessage} />}

        <FormBuilder<LoginFormData>
          schema={loginSchema}
          fields={LOGIN_FIELDS}
          onSubmit={handleLogin}
          defaultValues={LOGIN_DEFAULT_VALUES}
          isLoading={isPending}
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
