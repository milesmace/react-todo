import { Link } from 'react-router-dom';

import { FormBuilder } from '@/components/forms';
import { FormMessage } from '@/components/forms/utils';
import { ROUTES } from '@/constants';
import { useRegister } from '@/hooks';
import { getBrowserTimezone } from '@/utils';

import {
  registerSchema,
  REGISTER_DEFAULT_VALUES,
  REGISTER_FIELDS,
  type RegisterFormData,
} from './registerForm.constants';

export const RegisterContainer = () => {
  const { mutate: register, isPending, isSuccess, error } = useRegister();

  const handleRegister = (data: RegisterFormData) => {
    const payload = {
      ...data,
      timezone: getBrowserTimezone(),
    };
    register(payload);
  };

  const getErrorMessage = (): string => {
    if (!error?.response?.data) return 'Registration failed. Please try again.';
    const data = error.response.data;
    if (data.detail) return data.detail;
    // Handle field errors (e.g., { email: ["Already exists"] })
    const firstField = Object.keys(data)[0];
    const fieldErrors = data[firstField];
    if (Array.isArray(fieldErrors)) return fieldErrors[0];
    return 'Registration failed. Please try again.';
  };

  if (isSuccess) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body items-center text-center">
          <div className="text-success mb-4 text-5xl">✉️</div>
          <h2 className="card-title text-success">Check Your Email!</h2>
          <p className="text-base-content/70">
            We&apos;ve sent a verification link to your email address.
            <br />
            Please click the link to activate your account.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title mb-4 text-2xl">Create Account</h2>
        <p className="text-base-content/70 mb-6">
          Join us today! Fill in the details below.
        </p>

        {error && <FormMessage type="error" message={getErrorMessage()} />}

        <FormBuilder<RegisterFormData>
          schema={registerSchema}
          fields={REGISTER_FIELDS}
          onSubmit={handleRegister}
          defaultValues={REGISTER_DEFAULT_VALUES}
          isLoading={isPending}
          mode="onTouched"
          submitLabel="Create Account"
          submitPosition="full"
        />

        <div className="divider">OR</div>

        <p className="text-base-content/70 text-center text-sm">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="link link-primary">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
