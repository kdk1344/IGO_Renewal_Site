import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger" | "danger-solid" | "ghost" | "brand" | "accent" | "plus" ;
type Size = "sm" | "md" | "xm";

const VARIANT_CLASS: Record<Variant, string> = {
  plus: "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50",
  brand: "bg-emerald-600 hover:bg-emerald-700 text-white",
  accent: "bg-igo-accent hover:bg-sky-600 text-white",
  primary: "bg-primary-600 hover:bg-primary-700 text-white shadow-sm",
  secondary: "border border-slate-300 text-slate-700 hover:bg-slate-50",
  danger: "bg-danger-600 hover:bg-danger-500 text-danger-50",
  "danger-solid": "bg-danger-600 hover:bg-danger-700 text-white shadow-sm",
  ghost: "text-slate-500 hover:bg-slate-100",
};

const SIZE_CLASS: Record<Size, string> = {
  sm: "px-2 py-1 text-[11px] rounded",
  md: "px-4 py-2 text-sm rounded-lg",
  xm: "px-6 py-2.5 text-xs rounded-full",
};

type BaseProps = {
  icon?: string;
  children: ReactNode;
  className?: string;
  variant?: Variant;
  size?: Size;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps & { href: string; target?: string };

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", icon, children, className = "" } = props;
  const classes = `inline-flex items-center justify-center gap-1.5 font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} target={props.target} className={classes}>
        {icon && <i className={icon} />}
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button {...buttonProps} className={classes}>
      {icon && <i className={icon} />}
      {children}
    </button>
  );
}