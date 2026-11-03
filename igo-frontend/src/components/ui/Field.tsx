import { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const FIELD_BASE = "w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition text-xs";

export function Label({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <label className="block font-semibold text-slate-700 mb-1 text-xs">
      {children} {required && <span className="text-danger-600">*</span>}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return <input {...rest} className={`${FIELD_BASE} ${className}`} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className = "", ...rest } = props;
  return <textarea {...rest} className={`${FIELD_BASE} ${className}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  const { className = "", ...rest } = props;
  return <select {...rest} className={`${FIELD_BASE} ${className}`} />;
}

export function Checkbox({ label, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-2 font-semibold text-slate-700 text-xs">
      <input type="checkbox" {...rest} className="rounded text-primary-600 focus:ring-primary-500" />
      {label}
    </label>
  );
}

export function FormRow({ children, cols = 1 }: { children: ReactNode; cols?: 1 | 2 }) {
  return <div className={cols === 2 ? "grid grid-cols-2 gap-4" : ""}>{children}</div>;
}

