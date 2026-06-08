"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { z } from "zod";

type FormContextType = {
  errors: Record<string, string>;
  setFieldError: (name: string, error: string) => void;
  clearFieldError: (name: string) => void;
  schema?: z.ZodType;
};

const FormContext = createContext<FormContextType | null>(null);

export const useFormValidation = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error(
      "useFormValidation must be used within a <ValidatorForm />",
    );
  }
  return context;
};

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  schema?: z.ZodType;
}

export const ValidatorForm = ({
  children,
  onSubmit,
  action,
  schema,
  ...props
}: FormProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setFieldError = useCallback((name: string, error: string) => {
    setErrors((prev) =>
      prev[name] === error ? prev : { ...prev, [name]: error },
    );
  }, []);

  const clearFieldError = useCallback((name: string) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    if (schema) {
      const result = schema.safeParse(data);

      if (!result.success) {
        e.preventDefault();
        e.stopPropagation();

        const newErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          const fieldName = issue.path.join(".");
          if (!newErrors[fieldName]) newErrors[fieldName] = issue.message;
        });

        setErrors(newErrors);

        const elements = Array.from(form.elements) as HTMLInputElement[];
        const firstInvalid = elements.find(
          (el) => el.name && newErrors[el.name],
        );
        firstInvalid?.focus();
        return;
      }
    } else {
      const elements = Array.from(form.elements) as HTMLInputElement[];
      let isFormValid = true;
      const newErrors: Record<string, string> = {};

      elements.forEach((el) => {
        if (!el.name) return;

        if (!el.checkValidity()) {
          isFormValid = false;
          newErrors[el.name] = el.validationMessage;
        }
      });

      if (!isFormValid) {
        e.preventDefault();
        e.stopPropagation();
        setErrors(newErrors);
        const firstInvalid = elements.find(
          (el) => el.name && !el.checkValidity(),
        );
        firstInvalid?.focus();
        return;
      }
    }

    setErrors({});
    if (onSubmit) onSubmit(e);
  };

  return (
    <FormContext.Provider
      value={{ errors, setFieldError, clearFieldError, schema }}
    >
      <form {...props} action={action} onSubmit={handleSubmit} noValidate>
        {children}
      </form>
    </FormContext.Provider>
  );
};

interface ValidatorInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
}

export const ValidatorInput = ({
  name,
  onChange,
  onFocus,
  onBlur,
  className,
  ...props
}: ValidatorInputProps) => {
  const { errors, setFieldError, clearFieldError, schema } =
    useFormValidation();
  const [isFocused, setFocused] = useState(false);
  const error = errors[name];

  const handleValidation = (target: HTMLInputElement) => {
    const form = target.form;
    if (!form) return;

    if (schema) {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      const result = schema.safeParse(data);

      if (!result.success) {
        const fieldIssue = result.error.issues.find(
          (issue) => issue.path.join(".") === name,
        );

        if (fieldIssue) {
          setFieldError(name, fieldIssue.message);
          return;
        }
      }

      clearFieldError(name);
    } else {
      if (!target.checkValidity())
        setFieldError(name, target.validationMessage);
      else clearFieldError(name);
    }
  };

  return (
    <div className="relative w-full">
      <input
        {...props}
        id={props.id || name}
        name={name}
        onFocus={(e) => {
          setFocused(true);
          handleValidation(e.currentTarget);
          if (onFocus) onFocus(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          handleValidation(e.currentTarget);
          if (onBlur) onBlur(e);
        }}
        onChange={(e) => {
          if (error) handleValidation(e.currentTarget);
          if (onChange) onChange(e);
        }}
        className={className}
      />
      {error && isFocused && (
        <div
          role="alert"
          className="absolute z-50 top-full left-2 mt-1 bg-primary text-white text-xs py-2 px-3 rounded-md shadow-xl max-w-xs pointer-events-none origin-top animate-in fade-in zoom-in-95 duration-100"
        >
          <div className="absolute bottom-full left-4 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-primary" />

          <div className="flex items-center gap-1.5">
            <span className="font-medium tracking-wide">{error}</span>
          </div>
        </div>
      )}
    </div>
  );
};
