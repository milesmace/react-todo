import { useRef } from 'react';
import type { FieldValues, ControllerRenderProps, Path } from 'react-hook-form';

export interface FileUploadProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Field props from FormField */
  field?: ControllerRenderProps<TFieldValues, Path<TFieldValues>>;
  /** Whether field has error */
  hasError?: boolean;
  /** Accepted file types (e.g., "image/*,.pdf") */
  accept?: string;
  /** Allow multiple files */
  multiple?: boolean;
  /** Disable the input */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function FileUpload<TFieldValues extends FieldValues = FieldValues>({
  field,
  hasError,
  accept,
  multiple = false,
  disabled,
  className,
}: FileUploadProps<TFieldValues>) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // For multiple files, pass FileList; for single, pass the first File
    if (multiple) {
      field?.onChange(files);
    } else {
      field?.onChange(files[0] ?? null);
    }
  };

  // Get display text for selected files
  const getDisplayText = (): string => {
    if (!field?.value) return '';

    if ((field.value as unknown) instanceof FileList) {
      if (field.value.length === 0) return '';
      if (field.value.length === 1) return field.value[0].name;
      return `${field.value.length} files selected`;
    }

    if ((field.value as unknown) instanceof File) {
      return field.value.name;
    }

    return '';
  };

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
        onBlur={field?.onBlur}
        className={`file-input file-input-bordered w-full ${hasError ? 'file-input-error' : ''} ${className ?? ''}`}
        aria-invalid={hasError}
      />
      {field?.value && (
        <div className="text-base-content/70 flex items-center gap-2 text-sm">
          <FileIcon className="h-4 w-4" />
          <span className="truncate">{getDisplayText()}</span>
          <button
            type="button"
            onClick={() => {
              field.onChange(null);
              if (inputRef.current) {
                inputRef.current.value = '';
              }
            }}
            className="text-error hover:text-error/80 ml-auto"
            aria-label="Remove file"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Icons (inline to avoid external dependency)
// ============================================================================

function FileIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
