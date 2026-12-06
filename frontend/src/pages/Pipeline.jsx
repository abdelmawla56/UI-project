import { Link } from 'react-router-dom'

function Pipeline({ jobs, onChangeStage }) {
  const columns = [
    { key: 'Saved', title: 'Saved', dotClass: 'bg-indigo-500', textClass: 'text-indigo-400' },
    { key: 'Applied', title: 'Applied', dotClass: 'bg-blue-500', textClass: 'text-blue-400' },
    { key: 'Interviewing', title: 'Interviewing', dotClass: 'bg-amber-400', textClass: 'text-amber-300' },
    { key: 'Offer', title: 'Offer Received', dotClass: 'bg-emerald-400', textClass: 'text-emerald-400' },
    { key: 'Rejected', title: 'Rejected', dotClass: 'bg-rose-400', textClass: 'text-rose-400' },
  ]

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Application Pipeline</h1>
          <p className="text-sm text-slate-400 mt-1">
            Track and move your applications through every interview stage
          </p>
        </div>

        <Link
          to="/add-job"
          className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition self-start sm:self-auto"
        >
          + New Application
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {columns.map((column) => {
          const columnJobs = jobs.filter((job) => job.stage === column.key)

          return (
            <section
              key={column.key}
              className="bg-slate-800/60 rounded-xl border border-slate-700/80 p-4 flex flex-col"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-700/80">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${column.dotClass}`}></span>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200">{column.title}</h2>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 font-semibold">
                  {columnJobs.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {columnJobs.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">No jobs in this stage</p>
                ) : (
                  columnJobs.map((job) => (
                    <article
                      key={job.id}
                      className="p-3.5 bg-slate-900/80 rounded-lg border border-slate-700/80 hover:border-slate-600 transition"
                    >
                      <div className="flex justify-between items-start mb-1 gap-2">
                        <span className={`text-xs font-bold ${column.textClass}`}>{job.company}</span>
                        <span className="text-[10px] text-slate-400 shrink-0">{job.dateApplied}</span>
                      </div>
                      <h3 className="text-xs font-semibold text-white">{job.title}</h3>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {job.location} &bull; {job.salaryLabel}
                      </p>

                      <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                        <select
                          aria-label={`Change stage for ${job.title}`}
                          value={job.stage}
                          onChange={(e) => onChangeStage(job.id, e.target.value)}
                          className="bg-slate-800 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Saved">Saved</option>
                          <option value="Applied">Applied</option>
                          <option value="Interviewing">Interviewing</option>
                          <option value="Offer">Offer</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                        <Link
                          to={`/jobs/${job.id}`}
                          className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                          View &rarr;
                        </Link>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default Pipeline
