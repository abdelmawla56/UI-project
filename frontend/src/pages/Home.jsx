import { Link } from 'react-router-dom'

function Home({ jobs }) {
  const totalJobs = jobs.length
  const interviewsCount = jobs.filter((job) => job.stage === 'Interviewing').length
  const offersCount = jobs.filter((job) => job.stage === 'Offer').length

  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 py-20 text-center sm:py-28">
        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight max-w-3xl mx-auto leading-tight">
          Track Your Software <span className="text-indigo-400">Engineering</span> Applications
        </h1>
        <p className="mt-5 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          A clean, organized way to keep track of job submissions, upcoming interviews, and career offers all in one place.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
          <Link
            to="/dashboard"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-lg transition"
          >
            View Dashboard
          </Link>
          <Link
            to="/jobs"
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-sm rounded-lg transition"
          >
            Browse Jobs
          </Link>
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/50 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-5 bg-slate-800/50 border border-slate-800 rounded-xl">
            <p className="text-3xl font-bold text-white">{totalJobs}</p>
            <p className="text-sm text-slate-400 mt-1">Applications Tracked</p>
          </div>
          <div className="p-5 bg-slate-800/50 border border-slate-800 rounded-xl">
            <p className="text-3xl font-bold text-amber-400">{interviewsCount}</p>
            <p className="text-sm text-slate-400 mt-1">Active Interviews</p>
          </div>
          <div className="p-5 bg-slate-800/50 border border-slate-800 rounded-xl">
            <p className="text-3xl font-bold text-emerald-400">{offersCount}</p>
            <p className="text-sm text-slate-400 mt-1">Offers Received</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Key Features</h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Designed to keep your daily job hunt straightforward and focused
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-6 bg-slate-800/60 border border-slate-700/80 rounded-xl hover:border-slate-600 transition">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm mb-4">
              01
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Visual Pipeline</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Organize every opportunity across five stages: Saved, Applied, Interviewing, Offer, and Rejected.
            </p>
            <Link
              to="/pipeline"
              className="inline-block mt-4 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Open Pipeline &rarr;
            </Link>
          </article>

          <article className="p-6 bg-slate-800/60 border border-slate-700/80 rounded-xl hover:border-slate-600 transition">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm mb-4">
              02
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Analytics & Summary</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Review monthly submission volumes, acceptance rates, and stage breakdowns with live interactive charts.
            </p>
            <Link
              to="/dashboard"
              className="inline-block mt-4 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Open Dashboard &rarr;
            </Link>
          </article>

          <article className="p-6 bg-slate-800/60 border border-slate-700/80 rounded-xl hover:border-slate-600 transition">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-sm mb-4">
              03
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Quick Entry</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Log company names, job titles, salary expectations in EGP, and important interview dates with ease.
            </p>
            <Link
              to="/add-job"
              className="inline-block mt-4 text-xs font-semibold text-amber-400 hover:text-amber-300"
            >
              Add Application &rarr;
            </Link>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Home
