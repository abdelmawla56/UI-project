import { useState } from 'react'
import { Link } from 'react-router-dom'
import DataCard from '../components/DataCard'
import Modal from '../components/Modal'

function Jobs({ jobs, onDeleteJob }) {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedStage, setSelectedStage] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [jobToDelete, setJobToDelete] = useState(null)

  const filteredJobs = jobs.filter((job) => {
    const query = searchText.toLowerCase().trim()
    const matchesSearch =
      query === '' ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query) ||
      (job.skills && job.skills.join(' ').toLowerCase().includes(query))

    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory
    const matchesStage = selectedStage === 'All' || job.stage === selectedStage

    return matchesSearch && matchesCategory && matchesStage
  })

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'newest') {
      return (b.dateApplied || '').localeCompare(a.dateApplied || '')
    }
    if (sortBy === 'oldest') {
      return (a.dateApplied || '').localeCompare(b.dateApplied || '')
    }
    if (sortBy === 'salary-high') {
      return (b.salaryMin || 0) - (a.salaryMin || 0)
    }
    if (sortBy === 'company') {
      return a.company.localeCompare(b.company)
    }
    return 0
  })

  function handleConfirmDelete() {
    if (jobToDelete) {
      onDeleteJob(jobToDelete.id)
      setJobToDelete(null)
    }
  }

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Developer Job Board</h1>
          <p className="text-sm text-slate-400 mt-1">
            Search, filter, sort, and manage all your software engineering applications
          </p>
        </div>
        <Link
          to="/add-job"
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition self-start sm:self-auto"
        >
          + Add Application
        </Link>
      </div>

      <div className="p-4 bg-slate-800/60 border border-slate-700/80 rounded-xl flex flex-col md:flex-row gap-3 items-center mb-6">
        <div className="w-full md:flex-1">
          <label htmlFor="search-input" className="sr-only">
            Search jobs
          </label>
          <input
            type="text"
            id="search-input"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by title, company, location, or skill..."
            className="w-full px-4 py-2.5 bg-slate-900/90 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        <div className="w-full md:w-auto flex flex-wrap gap-2">
          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2.5 bg-slate-900/90 border border-slate-700 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Categories</option>
            <option value="Frontend">Frontend</option>
            <option value="Full Stack">Full Stack</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Backend">Backend</option>
            <option value="Internship">Internship</option>
          </select>

          <select
            aria-label="Filter by stage"
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value)}
            className="px-3 py-2.5 bg-slate-900/90 border border-slate-700 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Stages</option>
            <option value="Saved">Saved</option>
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            aria-label="Sort jobs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 bg-slate-900/90 border border-slate-700 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="salary-high">Sort: Highest Salary</option>
            <option value="company">Sort: Company A-Z</option>
          </select>
        </div>
      </div>

      <p className="text-xs text-slate-400 mb-4">
        Showing <span className="text-white font-semibold">{sortedJobs.length}</span> of {jobs.length} applications
      </p>

      {sortedJobs.length === 0 ? (
        <div className="p-10 bg-slate-800/40 border border-slate-700/80 rounded-xl text-center">
          <p className="text-base font-semibold text-white">No matching applications found</p>
          <p className="text-xs text-slate-400 mt-1">Try changing your search keyword or filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearchText('')
              setSelectedCategory('All')
              setSelectedStage('All')
            }}
            className="mt-4 px-4 py-2 text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="space-y-4">
          {sortedJobs.map((job) => (
            <DataCard key={job.id} job={job} onDelete={(item) => setJobToDelete(item)} />
          ))}
        </section>
      )}

      <Modal
        isOpen={jobToDelete !== null}
        title="Delete Application"
        message={
          jobToDelete
            ? `Are you sure you want to delete "${jobToDelete.title}" at ${jobToDelete.company}? This action cannot be undone.`
            : ''
        }
        confirmText="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setJobToDelete(null)}
      />
    </div>
  )
}

export default Jobs
