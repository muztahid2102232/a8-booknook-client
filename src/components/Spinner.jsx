export default function Spinner({ className = "", label = "Loading..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 py-20 ${className}`}
    >
      <div className="size-12 animate-spin rounded-full border-4 border-[#818CF8]/25 border-t-[#6366F1]" />
      <span className="font-dmsans text-sm text-gray-500">{label}</span>
    </div>
  );
}
