import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white rounded-xl space-y-6 border border-slate-200 shadow-sm ${className}`}>{children}</div>;
}

export function PageHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      </div>
      {action && <div className="flex gap-2">{action}</div>}
    </div>
  );
}

export function Badge({ tone, children }: { tone: "success" | "neutral" | "warning" | "info"; children: ReactNode }) {
  const toneClass = {
    success: "text-emerald-600",
    neutral: "text-slate-400",
    warning: "text-amber-600",
    info: "bg-primary-50 text-primary-600 px-2 py-0.5 rounded text-[11px] font-bold",
  }[tone];
  return <span className={toneClass}>{children}</span>;
}


