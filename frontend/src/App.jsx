import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import initialJobs from './data/jobs.json'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'
import JobForm from './pages/JobForm'
import Login from './pages/Login'
import Register from './pages/Register'
import Pipeline from './pages/Pipeline'
import ProfileSettings from './pages/ProfileSettings'
import NotFound from './pages/NotFound'

function App() {
  const [jobs, setJobs] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const savedJobs = localStorage.getItem('raktech_jobs')
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs))
    } else {
      setJobs(initialJobs)
      localStorage.setItem('raktech_jobs', JSON.stringify(initialJobs))
    }

    const savedUser = localStorage.getItem('raktech_current_user')
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    }

    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('raktech_jobs', JSON.stringify(jobs))
    }
  }, [jobs, loaded])

  function handleAddJob(newJob) {
    setJobs([newJob, ...jobs])
  }

  function handleUpdateJob(updatedJob) {
    const nextJobs = jobs.map((item) => (item.id === updatedJob.id ? updatedJob : item))
    setJobs(nextJobs)
  }

  function handleDeleteJob(jobId) {
    const nextJobs = jobs.filter((item) => item.id !== jobId)
    setJobs(nextJobs)
  }

  function handleChangeStage(jobId, newStage) {
    const nextJobs = jobs.map((item) => {
      if (item.id === jobId) {
        return { ...item, stage: newStage }
      }
      return item
    })
    setJobs(nextJobs)
  }

  function handleLogin(user) {
    setCurrentUser(user)
    localStorage.setItem('raktech_current_user', JSON.stringify(user))
  }

  function handleLogout() {
    setCurrentUser(null)
    localStorage.removeItem('raktech_current_user')
  }

  return (
    <BrowserRouter>
      <div className="bg-slate-900 text-slate-100 min-h-screen flex flex-col font-sans">
        <Navbar currentUser={currentUser} onLogout={handleLogout} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home jobs={jobs} />} />
            <Route path="/dashboard" element={<Dashboard jobs={jobs} />} />
            <Route path="/jobs" element={<Jobs jobs={jobs} onDeleteJob={handleDeleteJob} />} />
            <Route path="/jobs/:id" element={<JobDetails jobs={jobs} onDeleteJob={handleDeleteJob} />} />
            <Route
              path="/add-job"
              element={<JobForm jobs={jobs} onAddJob={handleAddJob} onUpdateJob={handleUpdateJob} />}
            />
            <Route
              path="/edit-job/:id"
              element={<JobForm jobs={jobs} onAddJob={handleAddJob} onUpdateJob={handleUpdateJob} />}
            />
            <Route path="/pipeline" element={<Pipeline jobs={jobs} onChangeStage={handleChangeStage} />} />
            <Route path="/profile" element={<ProfileSettings currentUser={currentUser} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
