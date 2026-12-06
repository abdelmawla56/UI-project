import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import InputField from '../components/InputField'
import Button from '../components/Button'

function JobForm({ jobs, onAddJob, onUpdateJob }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditMode = Boolean(id)

  const [company, setCompany] = useState('')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Frontend')
  const [jobType, setJobType] = useState('Full-Time')
  const [stage, setStage] = useState('Applied')
  const [location, setLocation] = useState('')
  const [salaryMin, setSalaryMin] = useState('')
  const [salaryLabel, setSalaryLabel] = useState('')
  const [dateApplied, setDateApplied] = useState('2026-06-15')
  const [url, setUrl] = useState('')
  const [skillsText, setSkillsText] = useState('')
  const [description, setDescription] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEditMode) {
      const existing = jobs.find((item) => item.id === id)
      if (existing) {
        setCompany(existing.company || '')
        setTitle(existing.title || '')
        setCategory(existing.category || 'Frontend')
        setJobType(existing.jobType || 'Full-Time')
        setStage(existing.stage || 'Applied')
        setLocation(existing.location || '')
        setSalaryMin(existing.salaryMin ? String(existing.salaryMin) : '')
        setSalaryLabel(existing.salaryLabel || '')
        setDateApplied(existing.dateApplied || '2026-06-15')
        setUrl(existing.url || '')
        setSkillsText(existing.skills ? existing.skills.join(', ') : '')
        setDescription(existing.description || '')
        setNotes(existing.notes || '')
      }
    }
  }, [id, isEditMode, jobs])

  function validateForm() {
    const newErrors = {}

    if (!company.trim()) {
      newErrors.company = 'Company name is required.'
    }
    if (!title.trim()) {
      newErrors.title = 'Job title is required.'
    }
    if (!location.trim()) {
      newErrors.location = 'Location is required.'
    }
    if (!salaryLabel.trim()) {
      newErrors.salaryLabel = 'Expected salary in EGP is required.'
    }
    if (!dateApplied) {
      newErrors.dateApplied = 'Date applied is required.'
    }
    if (url.trim() && !url.startsWith('http://') && !url.startsWith('https://')) {
      newErrors.url = 'URL must start with http:// or https://'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const parsedSkills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '')

    const parsedSalaryMin = parseInt(salaryMin, 10) || 200000

    const jobData = {
      id: isEditMode ? id : String(Date.now()),
      company: company.trim(),
      title: title.trim(),
      category,
      jobType,
      stage,
      location: location.trim(),
      salaryMin: parsedSalaryMin,
      salaryMax: parsedSalaryMin + 40000,
      salaryLabel: salaryLabel.trim(),
      dateApplied,
      deadline: '2026-07-30',
      experience: '0 - 2 Years',
      url: url.trim(),
      description:
        description.trim() ||
        `${title.trim()} opportunity at ${company.trim()} focused on modern web development.`,
      responsibilities: [
        'Build clean and responsive user interfaces.',
        'Collaborate with engineers and designers on product features.',
      ],
      skills: parsedSkills.length > 0 ? parsedSkills : ['React', 'JavaScript', 'Tailwind CSS'],
      recruiterName: 'Hiring Team',
      recruiterRole: 'Talent Acquisition',
      recruiterEmail: `careers@${company.trim().toLowerCase().replace(/\s+/g, '')}.com`,
      notes: notes.trim(),
    }

    if (isEditMode) {
      onUpdateJob(jobData)
    } else {
      onAddJob(jobData)
    }

    navigate('/jobs')
  }

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          {isEditMode ? 'Edit Job Application' : 'Add Job Application'}
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          {isEditMode
            ? 'Update the details of your tracked position'
            : 'Fill in the details below to add a new position to your tracker'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 bg-slate-800/60 p-6 sm:p-8 rounded-xl border border-slate-700/80">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="company-name"
                label="Company Name"
                name="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Stripe, Paymob, Vodafone"
                required
                error={errors.company}
              />

              <InputField
                id="job-title"
                label="Job Title"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Junior Frontend Developer"
                required
                error={errors.title}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="job-category"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  Category
                </label>
                <select
                  id="job-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="UI/UX">UI/UX</option>
                  <option value="Backend">Backend</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="job-type"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  Job Type
                </label>
                <select
                  id="job-type"
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Part-Time">Part-Time</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="pipeline-stage"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                >
                  Application Stage
                </label>
                <select
                  id="pipeline-stage"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Saved">Saved</option>
                  <option value="Applied">Applied</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="job-location"
                label="Location / Mode"
                name="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Remote, Cairo, EG"
                required
                error={errors.location}
              />

              <InputField
                id="date-applied"
                label="Date Applied"
                type="date"
                name="dateApplied"
                value={dateApplied}
                onChange={(e) => setDateApplied(e.target.value)}
                required
                error={errors.dateApplied}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="salary-label"
                label="Expected Salary (ج.م)"
                name="salaryLabel"
                value={salaryLabel}
                onChange={(e) => setSalaryLabel(e.target.value)}
                placeholder="e.g. 25,000 - 35,000 ج.م / شهر"
                required
                error={errors.salaryLabel}
              />

              <InputField
                id="salary-min"
                label="Annual Base for Sorting (ج.م)"
                type="number"
                name="salaryMin"
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                placeholder="e.g. 300000"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="job-url"
                label="Job Posting URL"
                type="url"
                name="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://company.com/careers/job-id"
                error={errors.url}
              />

              <InputField
                id="job-skills"
                label="Skills (comma separated)"
                name="skills"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="React, Tailwind CSS, JavaScript"
              />
            </div>

            <div>
              <label
                htmlFor="job-description"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Role Description
              </label>
              <textarea
                id="job-description"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short summary of the role..."
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              ></textarea>
            </div>

            <div>
              <label
                htmlFor="job-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Notes & Next Steps
              </label>
              <textarea
                id="job-notes"
                rows="2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about referrals, interview rounds, or follow-up tasks..."
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              ></textarea>
            </div>

            <div className="pt-4 border-t border-slate-700/80 flex flex-wrap items-center gap-3">
              <Button type="submit" variant="primary" className="px-6 py-2.5">
                {isEditMode ? 'Update Application' : 'Save Application'}
              </Button>
              <Link
                to="/jobs"
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-medium rounded-lg text-sm transition"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>

        <aside className="space-y-6">
          <div className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/80">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Live Card Preview</h2>
            <p className="text-xs text-slate-400 mb-4">How your application will look:</p>

            <div className="p-4 bg-slate-900/90 rounded-lg border border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400">{company || 'Acme Tech'}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {stage}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white">{title || 'Junior Frontend Developer'}</h3>
              <p className="text-xs text-slate-400">
                {location || 'Remote'} &bull; {salaryLabel || '25,000 ج.م / شهر'}
              </p>
              <div className="pt-2 border-t border-slate-800 flex justify-between text-[11px] text-slate-400">
                <span>Applied: {dateApplied || 'Today'}</span>
                <span className="text-emerald-400 font-medium">{category}</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-slate-800/40 rounded-xl border border-slate-700/80 text-xs text-slate-400 space-y-2">
            <p className="font-semibold text-slate-200">Tips for tracking:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-400">
              <li>Save the job URL before the job posting expires.</li>
              <li>Keep salary ranges updated in EGP for easy comparison.</li>
              <li>Move cards as soon as you hear back from recruiters.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default JobForm
