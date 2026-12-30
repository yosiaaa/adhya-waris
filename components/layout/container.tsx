export default function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`flex px-20 py-14 ${className}`}>{children}</div>;
}
