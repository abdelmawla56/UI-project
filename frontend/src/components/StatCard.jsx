function StatCard({ label, value, subtitle, colorClass = 'text-white', subtitleClass = 'text-slate-400' }) {
  return (
    <div className="p-5 bg-slate-800/60 border border-slate-700/80 rounded-xl">
      <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{label}</p>
      <p className={`text-3xl font-bold mt-2 ${colorClass}`}>{value}</p>
      {subtitle && <span className={`inline-block mt-2 text-xs font-medium ${subtitleClass}`}>{subtitle}</span>}
    </div>
  )
}

export default StatCard
