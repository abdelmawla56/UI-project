import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-6xl font-bold text-indigo-400">404</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-white mt-4">Page Not Found</h1>
      <p className="text-sm text-slate-400 mt-2">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition"
        >
          Go to Home
        </Link>
        <Link
          to="/dashboard"
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-medium rounded-lg transition"
        >
          Open Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound
