export default function GlowButton({ children }) {
  return (
    <button className="rounded-2xl bg-cyan-400 px-7 py-4 font-semibold text-black shadow-[0_0_40px_rgba(34,211,238,0.35)] transition hover:scale-105">
      {children}
    </button>
  );
}
