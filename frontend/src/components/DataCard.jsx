import { Link } from 'react-router-dom'

function DataCard({ job, onDelete }) {
  let stageBadgeClass = 'bg-slate-700/40 text-slate-300 border-slate-600/40'

  if (job.stage === 'Interviewing') {
    stageBadgeClass = 'bg-amber-500/10 text-amber-300 border-amber-500/20'
  } else if (job.stage === 'Offer') {
    stageBadgeClass = 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
  } else if (job.stage === 'Applied') {
    stageBadgeClass = 'bg-blue-500/10 text-blue-300 border-blue-500/20'
  } else if (job.stage === 'Rejected') {
    stageBadgeClass = 'bg-rose-500/10 text-rose-300 border-rose-500/20'
  }

  return (
    <article className="p-5 bg-slate-800/60 border border-slate-700/80 rounded-xl hover:border-slate-600 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {job.company}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded border ${stageBadgeClass}`}>
            {job.stage}
          </span>
          <span className="text-xs text-slate-400">&bull; {job.location}</span>
          <span className="text-xs text-emerald-400 font-medium">&bull; {job.salaryLabel}</span>
        </div>

        <h2 className="text-lg font-bold text-white">{job.title}</h2>
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{job.description}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          <span className="px-2.5 py-0.5 rounded text-xs bg-slate-900 border border-slate-700/80 text-indigo-300">
            {job.category}
          </span>
          <span className="px-2.5 py-0.5 rounded text-xs bg-slate-900 border border-slate-700/80 text-slate-300">
            {job.jobType}
          </span>
          {job.skills &&
            job.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-0.5 rounded text-xs bg-slate-900 border border-slate-700/80 text-slate-300"
              >
                {skill}
              </span>
            ))}
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
        <span className="text-xs text-slate-400">{job.dateApplied}</span>
        <div className="flex items-center gap-2">
          <Link
            to={`/jobs/${job.id}`}
            className="px-3.5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition"
          >
            View Details
          </Link>
          <Link
            to={`/edit-job/${job.id}`}
            className="px-3 py-2 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(job)}
            className="px-3 py-2 text-xs font-medium bg-rose-600/15 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 rounded-lg transition cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default DataCard
