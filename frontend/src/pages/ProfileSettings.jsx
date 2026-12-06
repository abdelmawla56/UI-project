import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import InputField from '../components/InputField'
import Button from '../components/Button'

function ProfileSettings({ currentUser }) {
  const [fullName, setFullName] = useState('Youssef Mohamed')
  const [email, setEmail] = useState('youssef@student.zewailcity.edu.eg')
  const [university, setUniversity] = useState('University of Science and Technology, Zewail City')
  const [gradYear, setGradYear] = useState('2026')
  const [targetRoles, setTargetRoles] = useState('Frontend Engineer, React Developer')
  const [workMode, setWorkMode] = useState('Remote Only')
  const [expectedSalary, setExpectedSalary] = useState('20,000 - 35,000 ج.م')
  const [interviewReminders, setInterviewReminders] = useState(true)
  const [weeklySummary, setWeeklySummary] = useState(true)
  const [savedMessage, setSavedMessage] = useState('')

  useEffect(() => {
    const storedProfile = localStorage.getItem('raktech_profile')
    if (storedProfile) {
      const data = JSON.parse(storedProfile)
      setFullName(data.fullName || 'Youssef Mohamed')
      setEmail(data.email || 'youssef@student.zewailcity.edu.eg')
      setUniversity(data.university || 'University of Science and Technology, Zewail City')
      setGradYear(data.gradYear || '2026')
      setTargetRoles(data.targetRoles || 'Frontend Engineer, React Developer')
      setWorkMode(data.workMode || 'Remote Only')
      setExpectedSalary(data.expectedSalary || '20,000 - 35,000 ج.م')
      setInterviewReminders(data.interviewReminders !== false)
      setWeeklySummary(data.weeklySummary !== false)
    } else if (currentUser) {
      setFullName(currentUser.name)
      setEmail(currentUser.email)
    }
  }, [currentUser])

  function handleSave(e) {
    e.preventDefault()
    const profileData = {
      fullName,
      email,
      university,
      gradYear,
      targetRoles,
      workMode,
      expectedSalary,
      interviewReminders,
      weeklySummary,
    }
    localStorage.setItem('raktech_profile', JSON.stringify(profileData))
    setSavedMessage('Profile settings saved successfully.')
  }

  const initials = fullName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Student Profile & Settings</h1>
        <p className="text-sm text-slate-400 mt-1">Update your developer details and job search preferences</p>
      </div>

      <section className="bg-slate-800/60 p-6 rounded-xl border border-slate-700/80 mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-indigo-600 text-white font-bold text-xl flex items-center justify-center shrink-0">
          {initials || 'ST'}
        </div>
        <div className="text-center sm:text-left flex-1">
          <h2 className="text-xl font-bold text-white">{fullName}</h2>
          <p className="text-xs text-indigo-400 font-semibold mt-0.5">{university}</p>
          <p className="text-xs text-slate-400 mt-1">
            {targetRoles} &bull; Class of {gradYear}
          </p>
        </div>
        <div>
          <Link
            to="/dashboard"
            className="px-4 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition"
          >
            View Dashboard
          </Link>
        </div>
      </section>

      {savedMessage && (
        <div className="mb-6 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
          {savedMessage}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <section className="bg-slate-800/60 p-6 rounded-xl border border-slate-700/80">
          <h3 className="text-base font-bold text-white mb-4 border-b border-slate-700/80 pb-3">
            Personal Information
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="prof-name"
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <InputField
                id="prof-email"
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="prof-university"
                label="University / Institute"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
              />
              <InputField
                id="prof-grad"
                label="Graduation Year"
                value={gradYear}
                onChange={(e) => setGradYear(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="bg-slate-800/60 p-6 rounded-xl border border-slate-700/80">
          <h3 className="text-base font-bold text-white mb-4 border-b border-slate-700/80 pb-3">
            Career Preferences
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="pref-role"
                label="Target Roles"
                value={targetRoles}
                onChange={(e) => setTargetRoles(e.target.value)}
              />

              <div>
                <label
                  htmlFor="pref-type"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  Preferred Work Mode
                </label>
                <select
                  id="pref-type"
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Remote Only">Remote Only</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                  <option value="Open to Any">Open to Any</option>
                </select>
              </div>
            </div>

            <InputField
              id="pref-salary"
              label="Expected Salary Range (ج.م / شهر)"
              value={expectedSalary}
              onChange={(e) => setExpectedSalary(e.target.value)}
            />
          </div>
        </section>

        <section className="bg-slate-800/60 p-6 rounded-xl border border-slate-700/80">
          <h3 className="text-base font-bold text-white mb-4 border-b border-slate-700/80 pb-3">
            Email Notifications
          </h3>
          <div className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={interviewReminders}
                onChange={(e) => setInterviewReminders(e.target.checked)}
                className="mt-0.5 rounded bg-slate-900 border-slate-700 text-indigo-500 focus:ring-0"
              />
              <div>
                <p className="text-xs font-semibold text-white">Interview Reminders</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Receive email alerts 24 hours prior to scheduled interviews
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={weeklySummary}
                onChange={(e) => setWeeklySummary(e.target.checked)}
                className="mt-0.5 rounded bg-slate-900 border-slate-700 text-indigo-500 focus:ring-0"
              />
              <div>
                <p className="text-xs font-semibold text-white">Weekly Progress Summary</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Get a weekly email showing your application counts and pipeline updates
                </p>
              </div>
            </label>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-700/80 flex justify-end">
            <Button type="submit" variant="primary" className="px-5 py-2.5 text-xs">
              Save Preferences
            </Button>
          </div>
        </section>
      </form>
    </div>
  )
}

export default ProfileSettings
