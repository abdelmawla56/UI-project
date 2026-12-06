import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Modal from '../components/Modal'

function JobDetails({ jobs, onDeleteJob }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const job = jobs.find((item) => item.id === id)

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto w-full px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Application Not Found</h1>
        <p className="text-sm text-slate-400 mt-2">The job application you are looking for does not exist.</p>
        <Link
          to="/jobs"
          className="inline-block mt-6 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition"
        >
          &larr; Back to Job Board
        </Link>
      </div>
    )
  }

  function handleDeleteConfirm() {
    onDeleteJob(job.id)
    setShowDeleteModal(false)
    navigate('/jobs')
  }

  const recruiterInitials = job.recruiterName
    ? job.recruiterName
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'HR'

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
        <Link to="/jobs" className="hover:text-white transition">
          Jobs
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-slate-300">{job.company}</span>
        <span className="text-slate-600">/</span>
        <span className="text-indigo-400">{job.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-6">
          <div className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/80">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {job.company}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                    {job.stage}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mt-2">{job.title}</h1>
                <p className="text-sm text-slate-400 mt-1">
                  {job.location} &bull; {job.jobType} &bull; {job.category}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-400">Compensation</p>
                <p className="text-xl font-bold text-emerald-400 mt-0.5">{job.salaryLabel}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700/80 flex flex-wrap gap-3">
              <Link
                to={`/edit-job/${job.id}`}
                className="px-5 py-2.5 text-sm font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition"
              >
                Edit Application
              </Link>
              <button
                type="button"
                onClick={() => setShowDeleteModal(true)}
                className="px-4 py-2.5 text-sm font-medium rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 transition cursor-pointer"
              >
                Delete
              </button>
              <Link
                to="/jobs"
                className="px-4 py-2.5 text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              >
                &larr; Back to Jobs
              </Link>
            </div>
          </div>

          <article className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/80">
            <h2 className="text-lg font-bold text-white mb-3">About the Role</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{job.description}</p>
            {job.notes && (
              <div className="mt-4 p-4 bg-slate-900/70 border border-slate-700/80 rounded-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">Personal Notes</p>
                <p className="text-sm text-slate-300">{job.notes}</p>
              </div>
            )}
          </article>

          {job.responsibilities && job.responsibilities.length > 0 && (
            <article className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/80">
              <h2 className="text-lg font-bold text-white mb-3">Key Responsibilities</h2>
              <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 leading-relaxed">
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </article>
          )}

          {job.skills && job.skills.length > 0 && (
            <article className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/80">
              <h2 className="text-lg font-bold text-white mb-3">Required Technical Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-md text-xs font-medium bg-slate-900 border border-slate-700 text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          )}
        </section>

        <aside className="space-y-6">
          <div className="p-5 bg-slate-800/60 rounded-xl border border-slate-700/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Job Overview</h3>
            <dl className="space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-slate-700/80">
                <dt className="text-slate-400">Location:</dt>
                <dd className="text-slate-200 font-medium">{job.location}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-700/80">
                <dt className="text-slate-400">Employment Type:</dt>
                <dd className="text-slate-200 font-medium">{job.jobType}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-700/80">
                <dt className="text-slate-400">Experience:</dt>
                <dd className="text-slate-200 font-medium">{job.experience || '0 - 2 Years'}</dd>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-700/80">
                <dt className="text-slate-400">Date Applied:</dt>
                <dd className="text-slate-200 font-medium">{job.dateApplied}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Deadline:</dt>
                <dd className="text-amber-400 font-medium">{job.deadline || 'Open'}</dd>
              </div>
            </dl>
            {job.url && (
              <a
                href={job.url}
                target="_blank"
                rel="noreferrer"
                className="block mt-4 text-center py-2 text-xs font-medium bg-slate-900 hover:bg-slate-700 text-indigo-400 border border-slate-700 rounded-lg transition"
              >
                Open Job Posting &rarr;
              </a>
            )}
          </div>

          <div className="p-5 bg-slate-800/60 rounded-xl border border-slate-700/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Recruiting Contact</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 text-indigo-400 font-bold flex items-center justify-center border border-slate-700">
                {recruiterInitials}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{job.recruiterName || 'Hiring Team'}</p>
                <p className="text-xs text-slate-400">{job.recruiterRole || 'Talent Acquisition'}</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Contact: <span className="text-slate-200">{job.recruiterEmail || 'careers@company.com'}</span>
            </p>
          </div>
        </aside>
      </div>

      <Modal
        isOpen={showDeleteModal}
        title="Delete Application"
        message={`Are you sure you want to delete "${job.title}" at ${job.company}?`}
        confirmText="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  )
}

export default JobDetails
