import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { CircleAlert } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ShellProps {
  id: string;
  label: string;
  required?: boolean;
  optionalText?: string;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

function FieldShell({ id, label, required, optionalText, error, hint, className, children }: ShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 font-semibold text-ink">
        <span>
          {label}
          {required && (
            <span aria-hidden="true" className="ms-1 text-danger-600">
              *
            </span>
          )}
        </span>
        {!required && optionalText && <span className="text-[0.8125rem] font-normal text-muted">{optionalText}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-[0.875rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-[0.875rem] font-medium text-danger-600">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const control =
  'w-full rounded-md border bg-white px-4 text-ink placeholder:text-muted transition-colors ' +
  'focus:border-royal-600 focus-visible:outline-offset-0';

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string;
  label: string;
  optionalText?: string;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}

export function TextField({ id, label, optionalText, error, hint, required, wrapperClassName, className, ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} required={required} optionalText={optionalText} error={error} hint={hint} className={wrapperClassName}>
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, 'h-12', error ? 'border-danger-600' : 'border-navy-200 hover:border-navy-300', className)}
        {...props}
      />
    </FieldShell>
  );
}

interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id: string;
  label: string;
  optionalText?: string;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}

export function TextArea({ id, label, optionalText, error, hint, required, wrapperClassName, className, rows = 6, ...props }: TextAreaProps) {
  return (
    <FieldShell id={id} label={label} required={required} optionalText={optionalText} error={error} hint={hint} className={wrapperClassName}>
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, 'resize-y py-3 leading-relaxed', error ? 'border-danger-600' : 'border-navy-200 hover:border-navy-300', className)}
        {...props}
      />
    </FieldShell>
  );
}
