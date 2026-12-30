import { cn } from "cn";

const colors = {
  red: "border-red-300 text-red-700",
  blue: "border-blue-300 text-blue-800",
};

export type BadgeProps = {
  label: string;
  color: keyof typeof colors;
};

export default function Badge({ label, color }: BadgeProps) {
  return (
    <span
      className={cn(
        "rounded-sm border bg-white px-2 py-1 text-xs font-medium leading-4",
        colors[color],
      )}
    >
      {label}
    </span>
  );
}
