export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden">
      {/* لایه‌های گرادیان و Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,121,0,0.18),transparent_22%),radial-gradient(circle_at_left,rgba(2,55,109,0.30),transparent_30%),linear-gradient(135deg,#08101c_0%,#0b1d35_45%,#0a1630_100%)]" />
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#ff7900]/20 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#0f5ab5]/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.03))]" />
      
      {/* شبکه (Grid) */}
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:42px_42px]" />
    </div>
  );
}
