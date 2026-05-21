type BadgeVariant =
  | "Pending"
  | "Paid"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Failed"
  | "Cancelled"
  | "Approved"
  | "Rejected"
  | "Active"
  | "Inactive"
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "success"
  | "warning"
  | "error";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  Pending:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Paid: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Processing:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Shipped:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Delivered:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Cancelled:
    "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  Approved:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Rejected: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  Active:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Inactive:
    "bg-slate-100 text-slate-500 dark:bg-slate-700/60 dark:text-slate-400",
  default: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  secondary: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
  destructive: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  outline:
    "border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300",
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  warning:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  error: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function StatusBadge({
  variant = "default",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${
        variantStyles[variant] ?? variantStyles.default
      } ${className}`}
    >
      {children}
    </span>
  );
}
