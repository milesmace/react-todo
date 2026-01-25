import { useEffect, useRef } from 'react';
import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

export interface TextareaProps<TFieldValues extends FieldValues = FieldValues> {
  /** Field props from FormField */
  field?: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Disable the textarea */
  disabled?: boolean;
  /** Auto-focus this textarea */
  autoFocus?: boolean;
  /** Number of visible rows */
  rows?: number;
  /** Enable auto-resize based on content */
  autoResize?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function Textarea<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  placeholder,
  disabled,
  autoFocus,
  rows = 4,
  autoResize = false,
  className,
}: TextareaProps<TFieldValues>) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize functionality
  useEffect(() => {
    if (!autoResize || !textareaRef.current) return;

    const textarea = textareaRef.current;
    const adjustHeight = () => {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    };

    adjustHeight();
  }, [autoResize, field?.value]);

  return (
    <textarea
      {...field}
      ref={(el) => {
        // Merge refs
        (
          textareaRef as React.MutableRefObject<HTMLTextAreaElement | null>
        ).current = el;
        if (field?.ref) {
          if (typeof field.ref === 'function') {
            field.ref(el);
          }
        }
      }}
      placeholder={placeholder}
      disabled={disabled}
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus={autoFocus}
      rows={autoResize ? 1 : rows}
      className={`textarea w-full ${autoResize ? 'resize-none overflow-hidden' : ''} ${hasError ? 'textarea-error' : ''} ${className ?? ''}`}
      aria-invalid={hasError}
    />
  );
}
