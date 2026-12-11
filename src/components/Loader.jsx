export default function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-52 flex-col items-center justify-center gap-4 text-sm text-black/60"
    >
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-[#741923]/20 border-t-[#741923]" />
      პროდუქტები იტვირთება...
    </div>
  );
}