import { type LucideIcon } from "lucide-react";

export type ValueProps = {
  icon?: LucideIcon;
  title: string;
  desc: string;
};

export default function CardValue(props: ValueProps) {
  const { desc, title, icon: Icon } = props;
  return (
    <div className="flex flex-col justify-between items-start rounded-lg p-6 bg-slate-100 border border-slate-300">
      {Icon && <Icon size={65} />}
      <span className="font-medium text-xl text-slate-900 leading-7">
        {title}
      </span>
      <span className="text-base text-slate-600 leading-6">{desc}</span>
    </div>
  );
}
