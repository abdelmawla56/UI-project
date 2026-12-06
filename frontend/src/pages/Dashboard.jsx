import { Link } from 'react-router-dom'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import StatCard from '../components/StatCard'

function Dashboard({ jobs }) {
  const totalJobs = jobs.length
  const appliedCount = jobs.filter((j) => j.stage === 'Applied').length
  const interviewingCount = jobs.filter((j) => j.stage === 'Interviewing').length
  const offersCount = jobs.filter((j) => j.stage === 'Offer').length
  const savedCount = jobs.filter((j) => j.stage === 'Saved').length
  const rejectedCount = jobs.filter((j) => j.stage === 'Rejected').length

  const interviewRate = totalJobs > 0 ? Math.round(((interviewingCount + offersCount) / totalJobs) * 100) : 0

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthCounts = {}

  for (let i = 0; i < jobs.length; i++) {
    const dateText = jobs[i].dateApplied || ''
    const parts = dateText.split('-')
    if (parts.length >= 2) {
      const monthIndex = parseInt(parts[1], 10) - 1
      if (monthIndex >= 0 && monthIndex < 12) {
        const label = monthNames[monthIndex]
        monthCounts[label] = (monthCounts[label] || 0) + 1
      }
    }
  }

  const barData = monthNames
    .filter((m) => monthCounts[m] > 0)
    .map((m) => ({
      month: m,
      applications: monthCounts[m],
    }))

  const pieData = [
    { name: 'Saved', value: savedCount, color: '#6366f1' },
    { name: 'Applied', value: appliedCount, color: '#3b82f6' },
    { name: 'Interviewing', value: interviewingCount, color: '#f59e0b' },
    { name: 'Offer', value: offersCount, color: '#10b981' },
    { name: 'Rejected', value: rejectedCount, color: '#f43f5e' },
  ].filter((item) => item.value > 0)

  const recentJobs = [...jobs]
    .sort((a, b) => (b.dateApplied || '').localeCompare(a.dateApplied || ''))
    .slice(0, 5)

  function getStatusBadge(stage) {
    if (stage === 'Interviewing') {
      return 'bg-amber-500/10 text-amber-300 border-amber-500/20'
    }
    if (stage === 'Offer') {
      return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
    }
    if (stage === 'Applied') {
      return 'bg-blue-500/10 text-blue-300 border-blue-500/20'
    }
    if (stage === 'Rejected') {
      return 'bg-rose-500/10 text-rose-300 border-rose-500/20'
    }
    return 'bg-slate-700/40 text-slate-300 border-slate-600/40'
  }

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Application Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Overview of your software engineering applications</p>
        </div>
        <div>
          <Link
            to="/add-job"
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition"
          >
            + Add Application
          </Link>
        </div>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Tracked"
          value={totalJobs}
          subtitle={`${appliedCount} currently applied`}
          colorClass="text-white"
          subtitleClass="text-emerald-400"
        />
        <StatCard
          label="Interviews"
          value={interviewingCount}
          subtitle="Active interview rounds"
          colorClass="text-amber-400"
        />
        <StatCard
          label="Offers Received"
          value={offersCount}
          subtitle="Ready for decision"
          colorClass="text-emerald-400"
        />
        <StatCard
          label="Response Rate"
          value={`${interviewRate}%`}
          subtitle="Interviews & offers"
          colorClass="text-indigo-400"
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 p-6 bg-slate-800/60 border border-slate-700/80 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-white">Applications by Month</h2>
              <p className="text-xs text-slate-400 mt-0.5">Live count based on your tracked jobs</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
              {totalJobs} total
            </span>
          </div>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                />
                <Bar dataKey="applications" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 bg-slate-800/60 border border-slate-700/80 rounded-xl flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white mb-1">Stage Breakdown</h2>
            <p className="text-xs text-slate-400 mb-4">Distribution across stages</p>

            <div className="w-full h-60">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#f1f5f9',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <Link
            to="/pipeline"
            className="block w-full text-center mt-4 py-2.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            Open Pipeline Board &rarr;
          </Link>
        </div>
      </section>

      <section className="bg-slate-800/60 border border-slate-700/80 rounded-xl p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-white">Recent Applications</h2>
            <p className="text-xs text-slate-400 mt-0.5">Your latest active opportunities</p>
          </div>
          <Link to="/jobs" className="text-xs font-medium text-indigo-400 hover:text-indigo-300">
            View All &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase bg-slate-900/60 text-slate-400 border-b border-slate-700/80">
              <tr>
                <th scope="col" className="py-3 px-4 font-semibold">
                  Company
                </th>
                <th scope="col" className="py-3 px-4 font-semibold">
                  Position
                </th>
                <th scope="col" className="py-3 px-4 font-semibold">
                  Expected Salary
                </th>
                <th scope="col" className="py-3 px-4 font-semibold">
                  Date Applied
                </th>
                <th scope="col" className="py-3 px-4 font-semibold">
                  Status
                </th>
                <th scope="col" className="py-3 px-4 font-semibold text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/80 text-slate-300">
              {recentJobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-800/50 transition">
                  <td className="py-3.5 px-4 font-semibold text-white">{job.company}</td>
                  <td className="py-3.5 px-4">{job.title}</td>
                  <td className="py-3.5 px-4 font-medium text-emerald-400">{job.salaryLabel}</td>
                  <td className="py-3.5 px-4 text-slate-400">{job.dateApplied}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded text-xs font-medium border ${getStatusBadge(job.stage)}`}>
                      {job.stage}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to={`/jobs/${job.id}`}
                      className="text-indigo-400 hover:text-indigo-300 text-xs font-medium"
                    >
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
