import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-6 text-xs text-slate-400 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>&copy; 2026 RAK TECH. Built with React and Tailwind CSS.</p>
        <div className="flex gap-4">
          <Link to="/" className="hover:text-slate-200 transition">
            Home
          </Link>
          <Link to="/dashboard" className="hover:text-slate-200 transition">
            Dashboard
          </Link>
          <Link to="/jobs" className="hover:text-slate-200 transition">
            Jobs
          </Link>
          <Link to="/pipeline" className="hover:text-slate-200 transition">
            Pipeline
          </Link>
          <Link to="/login" className="hover:text-slate-200 transition">
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
