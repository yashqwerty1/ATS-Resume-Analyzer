export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl ${className}`}
    >
      {children}
    </div>
  );
}
