import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import Button from '../components/Button'

function Register({ onLogin }) {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [errors, setErrors] = useState({})

  function validate() {
    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = 'Full name is required.'
    }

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

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.'
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match.'
    }

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms of Service.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!validate()) {
      return
    }

    const savedUsersText = localStorage.getItem('raktech_users')
    const savedUsers = savedUsersText ? JSON.parse(savedUsersText) : []

    const alreadyExists = savedUsers.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase()
    )

    if (alreadyExists) {
      setErrors({ email: 'An account with this email already exists.' })
      return
    }

    const newUser = {
      name: name.trim(),
      email: email.trim(),
      password,
    }

    const updatedUsers = [...savedUsers, newUser]
    localStorage.setItem('raktech_users', JSON.stringify(updatedUsers))

    onLogin({
      name: newUser.name,
      email: newUser.email,
    })
    navigate('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto w-full px-4 py-14">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Create Account</h1>
        <p className="text-sm text-slate-400 mt-2">Start tracking your career applications for free</p>
      </div>

      <section className="bg-slate-800/60 p-6 sm:p-8 rounded-xl border border-slate-700/80">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <InputField
            id="reg-name"
            label="Full Name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Youssef Mohamed"
            required
            error={errors.name}
          />

          <InputField
            id="reg-email"
            label="University / Personal Email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="youssef@student.zewailcity.edu.eg"
            required
            error={errors.email}
          />

          <InputField
            id="reg-password"
            label="Create Password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            required
            error={errors.password}
          />

          <InputField
            id="reg-confirm-password"
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password"
            required
            error={errors.confirmPassword}
          />

          <div className="pt-1">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="terms-agree"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="rounded bg-slate-900 border-slate-700 text-indigo-500 focus:ring-0"
              />
              <label htmlFor="terms-agree" className="text-xs text-slate-400 cursor-pointer">
                I agree to the Terms of Service
              </label>
            </div>
            {errors.agreeTerms && <p className="text-xs text-rose-400 mt-1.5">{errors.agreeTerms}</p>}
          </div>

          <Button type="submit" variant="success" className="w-full py-2.5 mt-2">
            Create Account
          </Button>
        </form>

        <p className="text-xs text-slate-400 text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Sign In
          </Link>
        </p>
      </section>
    </div>
  )
}

export default Register
