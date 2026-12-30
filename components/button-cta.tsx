export default function ButtonCTA({ title }: { title: string; href?: string }) {
  return (
    <button className="h-12 w-full max-w-max rounded-lg py-3 px-6 flex items-center justify-center bg-red-600 text-white hover:bg-red-700">
      {title}
    </button>
  );
}
