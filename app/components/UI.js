// app/components/UI.js

export function Card({ title, description }) {
  return (
    <div className="p-6 border border-white/10 bg-white/[0.03] backdrop-blur-md rounded-xl">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/60">{description}</p>
    </div>
  );
}

export function Button({ children, onClick }) {
  return (
    <button onClick={onClick} className="px-6 py-2 bg-[#ff7900] text-white rounded-lg hover:bg-[#e66e00] transition">
      {children}
    </button>
  );
}
