/**
 * FormField Component
 * Accessible, typed form field with inline validation
 */

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { FormFieldProps } from '@/types/ui';
import { cn } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

export function FormField({
  label,
  name,
  type = 'text',
  required = false,
  placeholder,
  error,
  value,
  onChange,
  onBlur,
  disabled = false,
  ariaLabel,
  ariaDescribedBy,
}: FormFieldProps) {
  const inputId = `field-${name}`;
  const errorId = `${inputId}-error`;
  const describedBy = error ? errorId : ariaDescribedBy;

  const baseClasses = cn(
    'transition-smooth',
    error && 'border-destructive focus-visible:ring-destructive'
  );

  return (
    <div className="space-y-2">
      <Label 
        htmlFor={inputId} 
        className="text-sm font-medium text-foreground"
      >
        {label}
        {required && (
          <span className="text-destructive ml-1" aria-label="required">
            *
          </span>
        )}
      </Label>
      
      {type === 'textarea' ? (
        <Textarea
          id={inputId}
          name={name}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          aria-label={ariaLabel || label}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={baseClasses}
          rows={6}
        />
      ) : (
        <Input
          id={inputId}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          aria-label={ariaLabel || label}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={baseClasses}
        />
      )}
      
      {error && (
        <div
          id={errorId}
          className="flex items-center gap-2 text-sm text-destructive"
          role="alert"
        >
          <AlertCircle className="w-4 h-4" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

