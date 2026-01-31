import { useCallback, useEffect, useRef, useState } from 'react';

import type { ToastType } from '@/types/toast';

type ToastProps = {
  id: string;
  type: ToastType;
  message: string;
  durationInMs: number;
  onClose: (id: string) => void;
};

export const Toast = ({
  id,
  type,
  message,
  durationInMs,
  onClose,
}: ToastProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const remainingTimeRef = useRef<number>(durationInMs);

  const handleClose = useCallback(() => {
    setIsRemoving(true);
    // Wait for animation to complete before removing
    setTimeout(() => {
      onClose(id);
    }, 300); // Match animation duration
  }, [id, onClose]);

  // Trigger slide-in animation on mount
  useEffect(() => {
    // Small delay to trigger animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    return () => clearTimeout(timer);
  }, []);

  // Handle auto-dismiss with pause on hover
  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // If hovered, don't start/resume the timeout
    if (isHovered) {
      return;
    }

    // Calculate remaining time
    const timeToWait = remainingTimeRef.current;

    // Start the timeout
    startTimeRef.current = Date.now();
    timeoutRef.current = setTimeout(() => {
      handleClose();
    }, timeToWait);

    return () => {
      if (timeoutRef.current) {
        // Calculate elapsed time when cleaning up
        if (startTimeRef.current) {
          const elapsed = Date.now() - startTimeRef.current;
          remainingTimeRef.current = Math.max(
            0,
            remainingTimeRef.current - elapsed,
          );
        }
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isHovered, handleClose]);

  // Reset remaining time when duration changes
  useEffect(() => {
    if (!isHovered) {
      remainingTimeRef.current = durationInMs;
    }
  }, [durationInMs, isHovered]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    // Calculate and save remaining time
    if (timeoutRef.current && startTimeRef.current) {
      const elapsed = Date.now() - startTimeRef.current;
      remainingTimeRef.current = Math.max(
        0,
        remainingTimeRef.current - elapsed,
      );
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const alertTypeClass = type === 'neutral' ? '' : `alert-${type}`;

  return (
    <div
      className={`alert ${alertTypeClass} max-h-25 min-h-12 w-xs cursor-pointer overflow-y-auto py-2 shadow-lg transition-all duration-300 ease-in-out active:translate-y-1 active:scale-97 ${
        isVisible && !isRemoving
          ? 'translate-x-0 opacity-100'
          : 'translate-x-full opacity-0'
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClose}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClose();
        }
      }}
      aria-label="Click to dismiss toast"
    >
      <p>{message}</p>
    </div>
  );
};
