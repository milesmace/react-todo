import type { FieldValidationTrigger } from '../types';

export const getDefaultTrigger = (mode: string): FieldValidationTrigger => {
  switch (mode) {
    case 'onBlur':
    case 'onTouched':
      return 'blur';
    case 'onChange':
    case 'all':
      return 'change';
    case 'onSubmit':
    default:
      return 'submit';
  }
};
