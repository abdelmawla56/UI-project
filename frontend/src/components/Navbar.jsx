import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

function Navbar({ currentUser, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  function getLinkClass({ isActive }) {
    if (isActive) {
      return 'text-indigo-400 font-medium'
    }
    return 'text-slate-300 hover:text-white transition'
  }

  function handleLogoutClick() {
    onLogout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="bg-slate-900/90 backdrop-blur border-b border-slate-800 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-white font-bold text-lg">
          <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
            RT
          </span>
          <span>
            RAK <span className="text-indigo-400">TECH</span>
          </span>
        </Link>

        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={getLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/jobs" className={getLinkClass}>
            Job Board
          </NavLink>
          <NavLink to="/pipeline" className={getLinkClass}>
            Pipeline
          </NavLink>
          <NavLink to="/profile" className={getLinkClass}>
            Profile
          </NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <>
              <span className="text-xs text-slate-300">
                Hi, <span className="font-semibold text-white">{currentUser.name}</span>
              </span>
              <button
                type="button"
                onClick={handleLogoutClick}
                className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg transition cursor-pointer"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-sm text-slate-400 hover:text-white transition">
                Sign In
              </NavLink>
              <NavLink to="/register" className="text-sm text-slate-400 hover:text-white transition">
                Register
              </NavLink>
            </>
          )}
          <Link
            to="/add-job"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition"
          >
            + Add Job
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden px-3 py-1.5 text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700 rounded-lg"
          aria-label="Toggle Menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-2.5 text-sm">
            <NavLink to="/" end className={getLinkClass} onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/dashboard" className={getLinkClass} onClick={() => setMenuOpen(false)}>
              Dashboard
            </NavLink>
            <NavLink to="/jobs" className={getLinkClass} onClick={() => setMenuOpen(false)}>
              Job Board
            </NavLink>
            <NavLink to="/pipeline" className={getLinkClass} onClick={() => setMenuOpen(false)}>
              Pipeline
            </NavLink>
            <NavLink to="/profile" className={getLinkClass} onClick={() => setMenuOpen(false)}>
              Profile
            </NavLink>
          </nav>

          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3">
            <Link
              to="/add-job"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg"
            >
              + Add Job
            </Link>
            {currentUser ? (
              <button
                type="button"
                onClick={handleLogoutClick}
                className="px-3 py-2 text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 rounded-lg"
              >
                Sign Out ({currentUser.name})
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700 rounded-lg"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700 rounded-lg"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
