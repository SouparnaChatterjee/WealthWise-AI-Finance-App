'use client';

import { toast as hotToast } from 'react-hot-toast';

type ToastOptions = {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
};

export const useToast = () => {
  const toast = ({ title, description, variant = 'default' }: ToastOptions) => {
    const message = description ? `${title}: ${description}` : title;

    if (variant === 'destructive') {
      hotToast.error(message, {
        duration: 4000,
        position: 'top-right',
        style: {
          background: '#ef4444',
          color: '#white',
          padding: '16px',
          borderRadius: '8px',
        },
      });
    } else {
      hotToast.success(message, {
        duration: 4000,
        position: 'top-right',
        style: {
          background: '#10b981',
          color: '#white',
          padding: '16px',
          borderRadius: '8px',
        },
      });
    }
  };

  return { toast };
};
