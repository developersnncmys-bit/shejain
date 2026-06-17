import clsx from "clsx";

const styles: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  blacklisted: "bg-red-100 text-red-800",
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  in_progress: "bg-indigo-100 text-indigo-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-gray-200 text-gray-700",
  open: "bg-red-100 text-red-800",
  resolved: "bg-green-100 text-green-800",
  closed: "bg-gray-200 text-gray-700",
  visible: "bg-green-100 text-green-800",
  hidden: "bg-gray-200 text-gray-700",
  flagged: "bg-yellow-100 text-yellow-800",
  low: "bg-gray-100 text-gray-700",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

const labels: Record<string, string> = {
  in_progress: "In Progress",
};

export default function StatusBadge({ status }: { status: string }) {
  const label = labels[status] ?? status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span className={clsx("badge", styles[status] ?? "bg-gray-100 text-gray-700")}>
      {label}
    </span>
  );
}
