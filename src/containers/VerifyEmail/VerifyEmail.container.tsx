import { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import type { VerifyEmailFormData } from '@/components/forms';
import { FullPageLoader } from '@/components/loaders';
import { ROUTES } from '@/constants';
import { useVerifyEmail } from '@/hooks';

export const VerifyEmailContainer = () => {
  const navigate = useNavigate();
  const { token } = useParams<{ token: string }>();
  const { mutate: verifyEmail, isSuccess, error } = useVerifyEmail();

  const handleVerifyEmail = useCallback(
    (data: VerifyEmailFormData) => {
      verifyEmail(data, {
        onSuccess: () => {
          navigate(ROUTES.LOGIN);
        },
      });
    },
    [verifyEmail, navigate],
  );

  useEffect(() => {
    handleVerifyEmail({ token: token ?? '' });
  }, [handleVerifyEmail, token]);

  if (isSuccess) {
    return <div>Email verified successfully</div>;
  }

  if (error) {
    return <div>Error verifying email</div>;
  }

  return <FullPageLoader message="Verifying email..." />;
};
