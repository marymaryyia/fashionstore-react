export default function ErrorMessage({ message, onRetry }) {
  return <div className="my-8 border border-[#741923]/30 bg-white/40 p-8 text-center">
    <p className="mb-4 text-sm text-[#741923]">{message}</p>
    <button onClick={onRetry} className="bg-[#101010] px-6 py-3 text-xs text-white transition hover:bg-[#741923]">ხელახლა ცდა</button>
  </div>;
}
