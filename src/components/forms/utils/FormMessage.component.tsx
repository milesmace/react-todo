import type { FC } from 'react';

type FormMessageProps = {
  type: 'error' | 'success' | 'warning' | 'info';
  message: string;
};

export const FormMessage: FC<FormMessageProps> = ({ type, message }) => (
  <div className={`alert alert-${type} mb-4`}>
    <span>{message}</span>
  </div>
);
