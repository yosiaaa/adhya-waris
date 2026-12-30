import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export type CardProps = {
  imageProduct: string;
  category: string;
  productTitle: string;
  productDesc: string;
  linkText: string;
  href: string;
  icon?: LucideIcon;
};

export default function CardArticleNews({
  imageProduct,
  category,
  productTitle,
  productDesc,
  linkText,
  href,
  icon: Icon,
}: CardProps) {
  return (
    <article className="group flex flex-col gap-4">
      <div className="flex items-center justify-center overflow-hidden rounded-xl bg-slate-200">
        <Image
          src={imageProduct}
          alt={productTitle}
          width={500}
          height={500}
          className="object-cover object-center"
        />
      </div>

      <div className="flex flex-col items-start gap-2">
        <span className="text-xs font-medium uppercase text-blue-900">
          {category}
        </span>
        <h3 className="text-base font-semibold leading-6 text-slate-900 group-hover:text-blue-700">
          {productTitle}
        </h3>
        <p className="text-sm leading-5 text-slate-600">{productDesc}</p>
        <Link
          href={href}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-600 group-hover:text-blue-700"
        >
          {linkText}
          {Icon && <Icon size={16} />}
        </Link>
      </div>
    </article>
  );
}
