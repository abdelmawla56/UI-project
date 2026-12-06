import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import Button from '../components/Button'

function Login({ onLogin }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')

  function validate() {
    const newErrors = {}

    if (!email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!password) {
      newErrors.password = 'Password is required.'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    setAuthError('')

    if (!validate()) {
      return
    }

    const savedUsersText = localStorage.getItem('raktech_users')
    const savedUsers = savedUsersText ? JSON.parse(savedUsersText) : []

    const matchedUser = savedUsers.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase() && user.password === password
    )

    if (!matchedUser) {
      setAuthError('Invalid email or password. Please register an account first if you are new.')
      return
    }

    onLogin({
      name: matchedUser.name,
      email: matchedUser.email,
      rememberMe,
    })
    navigate('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto w-full px-4 py-14">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Sign In</h1>
        <p className="text-sm text-slate-400 mt-2">Access your saved jobs and applications</p>
      </div>

      <section className="bg-slate-800/60 p-6 sm:p-8 rounded-xl border border-slate-700/80">
        {authError && (
          <div className="mb-5 p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <InputField
            id="login-email"
            label="Email Address"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@university.edu.eg"
            required
            error={errors.email}
          />

          <InputField
            id="login-password"
            label="Password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            error={errors.password}
          />

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="remember-me"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded bg-slate-900 border-slate-700 text-indigo-500 focus:ring-0"
            />
            <label htmlFor="remember-me" className="text-xs text-slate-400 cursor-pointer">
              Remember this device
            </label>
          </div>

          <Button type="submit" variant="primary" className="w-full py-2.5 mt-2">
            Sign In
          </Button>
        </form>

        <p className="text-xs text-slate-400 text-center mt-6">
          Do not have an account?{' '}
          <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Create an account
          </Link>
        </p>
      </section>
    </div>
  )
}

export default Login
