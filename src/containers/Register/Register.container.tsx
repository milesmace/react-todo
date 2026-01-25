import { useState } from 'react';
import { Link } from 'react-router-dom';

import { FormBuilder } from '@/components/forms';
import { FormMessage } from '@/components/forms/utils';
import { ROUTES } from '@/constants';
import { getBrowserTimezone } from '@/utils';

import {
  registerSchema,
  REGISTER_DEFAULT_VALUES,
  REGISTER_FIELDS,
  type RegisterFormData,
} from './registerForm.constants';

export const RegisterContainer = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Add browser timezone to the payload
      const payload = {
        ...data,
        timezone: getBrowserTimezone(),
      };

      // Simulate API call
      console.log('Register data:', payload);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate success
      setSuccess(true);
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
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

        {error && <FormMessage type="error" message={error} />}

        <FormBuilder<RegisterFormData>
          schema={registerSchema}
          fields={REGISTER_FIELDS}
          onSubmit={handleRegister}
          defaultValues={REGISTER_DEFAULT_VALUES}
          isLoading={isLoading}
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
