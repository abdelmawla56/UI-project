function Button({ children, type = 'button', variant = 'primary', onClick, className = '' }) {
  let variantClass = 'bg-indigo-600 hover:bg-indigo-500 text-white'

  if (variant === 'secondary') {
    variantClass = 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
  } else if (variant === 'success') {
    variantClass = 'bg-emerald-600 hover:bg-emerald-500 text-white'
  } else if (variant === 'danger') {
    variantClass = 'bg-rose-600 hover:bg-rose-500 text-white'
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition cursor-pointer ${variantClass} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
