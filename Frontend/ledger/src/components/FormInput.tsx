import { FieldValues, UseFormRegister, FieldError } from "react-hook-form";

interface FormInputProps {
  label: string;
  type?: string;
  register: UseFormRegister<FieldValues>;
  name: string;
  error?: FieldError;
  placeholder?: string;
}

export default function FormInput({
  label,
  type = "text",
  register,
  name,
  error,
  placeholder,
}: FormInputProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        type={type}
        {...register(name)}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        placeholder={placeholder}
        className={`w-full rounded-2xl border px-4 py-3 text-sm shadow-sm outline-none transition focus:ring-2 ${
          error
            ? "border-rose-400 focus:ring-rose-200"
            : "border-slate-300 focus:border-amber-400 focus:ring-amber-100"
        }`}
        placeholder={placeholder}
      />
      {error && (
        <p id={`${name}-error`} className="text-rose-600 text-sm" role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}
