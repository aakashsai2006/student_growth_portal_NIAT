import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminNavbar from '../components/AdminNavbar'
import AdminStatCard from '../components/AdminStatCard'
import InfoCard from '../components/InfoCard'
import StudentTable from '../components/StudentTable'
import PerformerCard from '../components/PerformerCard'
import StreakCard from '../components/StreakCard'
import { approvalsAPI } from '../services/api'

const API_URL = 'https://student-growth-portal-backend.onrender.com/api'

interface Stats {
  totalStudents: number
  activeStudents: number
  avgCompletion: number
  totalTargets: number
  completedTargets: number
  activeTargets: number
  avgStreak: number
  completionLabel: string
  completionDesc: string
}

interface Subject {
  _id: string
  name: string
  topics: string[]
  color: string
}

interface ApprovalRequest {
  _id: string
  studentName: string
  studentNiatId: string
  section: string
  subject: string
  subTopic: string
  moduleName: string
  requestType: 'target' | 'completed'
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [selectedSection, setSelectedSection] = useState('IB-1')
  const [stats, setStats] = useState<Stats>({
    totalStudents: 0,
    activeStudents: 0,
    avgCompletion: 0,
    totalTargets: 0,
    completedTargets: 0,
    activeTargets: 0,
    avgStreak: 0,
    completionLabel: 'N/A',
    completionDesc: 'No data'
  })
  const [showAllStats, setShowAllStats] = useState(false)
  const [loading, setLoading] = useState(true)
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [showAddSubject, setShowAddSubject] = useState(false)
  const [newSubject, setNewSubject] = useState({ name: '', topics: '', color: 'blue' })
  const [subjectError, setSubjectError] = useState('')
  const [pendingApprovals, setPendingApprovals] = useState<ApprovalRequest[]>([])
  const [approvalsLoading, setApprovalsLoading] = useState(true)
  const [processingId, setProcessingId] = useState<string | null>(null)

  // Check admin authentication
  useEffect(() => {
    const isAdmin = localStorage.getItem('nxtwave_admin')
    if (!isAdmin) {
      navigate('/admin-login')
    }
  }, [navigate])

  // Fetch pending approvals
  const fetchPendingApprovals = useCallback(async () => {
    try {
      setApprovalsLoading(true)
      const requests = await approvalsAPI.getPending()
      setPendingApprovals(requests)
    } catch (error) {
      console.error('Error fetching pending approvals:', error)
    } finally {
      setApprovalsLoading(false)
    }
  }, [])

  // Handle approval
  const handleApprove = async (id: string) => {
    try {
      setProcessingId(id)
      await approvalsAPI.approve(id)
      setPendingApprovals(prev => prev.filter(r => r._id !== id))
    } catch (error) {
      console.error('Error approving request:', error)
    } finally {
      setProcessingId(null)
    }
  }

  // Handle rejection
  const handleReject = async (id: string) => {
    try {
      setProcessingId(id)
      await approvalsAPI.reject(id)
      setPendingApprovals(prev => prev.filter(r => r._id !== id))
    } catch (error) {
      console.error('Error rejecting request:', error)
    } finally {
      setProcessingId(null)
    }
  }

  // Fetch pending approvals on mount
  useEffect(() => {
    fetchPendingApprovals()
  }, [fetchPendingApprovals])

  // Fetch subjects
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        console.log('Fetching subjects from:', `${API_URL}/subjects`)
        const response = await fetch(`${API_URL}/subjects`)
        console.log('Subjects response status:', response.status)
        if (response.ok) {
          const data = await response.json()
          console.log('Subjects fetched:', data)
          setSubjects(data)
        } else {
          console.error('Failed to fetch subjects:', response.status, response.statusText)
        }
      } catch (error) {
        console.error('Error fetching subjects:', error)
      }
    }
    fetchSubjects()
  }, [])

  // Fetch stats when section changes
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const sectionParam = showAllStats ? '' : `?section=${selectedSection}`
        const response = await fetch(`${API_URL}/admin/stats${sectionParam}`)
        if (response.ok) {
          const data = await response.json()
          setStats(data)
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [selectedSection, showAllStats])

  const handleAddSubject = async () => {
    if (!newSubject.name.trim()) {
      setSubjectError('Subject name is required')
      return
    }

    try {
      const response = await fetch(`${API_URL}/subjects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSubject)
      })

      if (response.ok) {
        const data = await response.json()
        setSubjects([...subjects, data])
        setNewSubject({ name: '', topics: '', color: 'blue' })
        setShowAddSubject(false)
        setSubjectError('')
      } else {
        const error = await response.json()
        setSubjectError(error.message || 'Failed to add subject')
      }
    } catch (error) {
      setSubjectError('Failed to add subject')
    }
  }

  const handleDeleteSubject = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/subjects/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setSubjects(subjects.filter(s => s._id !== id))
      }
    } catch (error) {
      console.error('Error deleting subject:', error)
    }
  }

  const colorOptions = ['blue', 'green', 'purple', 'orange', 'pink', 'indigo']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Navbar */}
      <AdminNavbar selectedSection={selectedSection} onSectionChange={setSelectedSection} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-500 rounded-2xl p-8 mb-8 shadow-lg">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              {showAllStats ? 'All Sections' : `Section ${selectedSection}`} Dashboard
            </h1>
            <p className="text-sky-100 text-sm sm:text-base">
              {showAllStats 
                ? 'Overview of all students across all sections' 
                : `Manage and monitor student progress in section ${selectedSection}`}
            </p>
          </div>
        </div>

        {/* Statistics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AdminStatCard
            title="Total Students"
            value={loading ? '...' : stats.totalStudents}
            note={showAllStats ? 'All sections' : `In section ${selectedSection}`}
            color="blue"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            }
          />
          <AdminStatCard
            title="Active Students"
            value={loading ? '...' : stats.activeStudents}
            note="Active in last 7 days"
            color="orange"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            }
          />
          <AdminStatCard
            title="Avg Completion"
            value={loading ? '...' : `${stats.avgCompletion}%`}
            note={`${stats.completedTargets}/${stats.totalTargets} targets completed`}
            color="green"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <AdminStatCard
            title="Avg Streak"
            value={loading ? '...' : `${stats.avgStreak}d`}
            note="Average student streak"
            color="purple"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                />
              </svg>
            }
          />
        </div>

        {/* Subjects Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Subjects Offered</h2>
            <button
              onClick={() => setShowAddSubject(!showAddSubject)}
              className="flex items-center gap-2 px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Subject
            </button>
          </div>

          {/* Add Subject Form */}
          {showAddSubject && (
            <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Subject Name"
                  value={newSubject.name}
                  onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <input
                  type="text"
                  placeholder="Topic Names (comma separated)"
                  value={newSubject.topics}
                  onChange={(e) => setNewSubject({ ...newSubject, topics: e.target.value })}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <select
                  value={newSubject.color}
                  onChange={(e) => setNewSubject({ ...newSubject, color: e.target.value })}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {colorOptions.map(color => (
                    <option key={color} value={color}>{color.charAt(0).toUpperCase() + color.slice(1)}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddSubject}
                    className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => { setShowAddSubject(false); setSubjectError(''); }}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-700 dark:text-white font-medium rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
              {subjectError && (
                <p className="mt-2 text-sm text-red-500">{subjectError}</p>
              )}
            </div>
          )}

          {/* Subjects List */}
          <div className="flex flex-wrap gap-3">
            {subjects.map((subject) => {
              const colorClasses: Record<string, string> = {
                blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
                green: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800',
                purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
                orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800',
                pink: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800',
                indigo: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
              }
              return (
                <div
                  key={subject._id}
                  className={`group flex items-center gap-2 px-4 py-2 rounded-lg border ${colorClasses[subject.color] || colorClasses.blue}`}
                >
                  <span className="font-medium">{subject.name}</span>
                  <button
                    onClick={() => handleDeleteSubject(subject._id)}
                    className="opacity-0 group-hover:opacity-100 ml-1 text-gray-400 hover:text-red-500 transition-all"
                    title="Delete subject"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )
            })}
            {subjects.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-sm">No subjects added yet</p>
            )}
          </div>
        </div>

        {/* Info Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <InfoCard
            title="Subjects Offered"
            content={String(subjects.length)}
            description={subjects.map(s => s.name).join(', ') || 'No subjects'}
            tint="blue"
          />
          <InfoCard
            title="Active Targets"
            content={loading ? '...' : String(stats.activeTargets)}
            description={showAllStats ? 'Across all students' : `In section ${selectedSection}`}
            tint="pink"
          />
          <InfoCard
            title="Completion Rate"
            content={loading ? '...' : stats.completionLabel}
            description={stats.completionDesc}
            tint="green"
          />
        </div>

        {/* Pending Approvals Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Pending Approvals</h2>
              {pendingApprovals.length > 0 && (
                <span className="px-2.5 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-medium rounded-full">
                  {pendingApprovals.length} pending
                </span>
              )}
            </div>
            <button
              onClick={fetchPendingApprovals}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
          </div>

          {approvalsLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600"></div>
            </div>
          ) : pendingApprovals.length === 0 ? (
            <div className="text-center py-8">
              <svg className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500 dark:text-gray-400">No pending approval requests</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Student</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Section</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Subject</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Module</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Request Type</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingApprovals.map((request) => (
                    <tr 
                      key={request._id} 
                      className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">{request.studentName}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{request.studentNiatId}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 text-xs font-medium rounded">
                          {request.section}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{request.subject}</td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-gray-800 dark:text-white text-sm">{request.subTopic}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{request.moduleName}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          request.requestType === 'completed'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                            : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                        }`}>
                          {request.requestType === 'completed' ? 'Mark Completed' : 'Set Target'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-400">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleApprove(request._id)}
                            disabled={processingId === request._id}
                            className="px-3 py-1.5 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
                          >
                            {processingId === request._id ? (
                              <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(request._id)}
                            disabled={processingId === request._id}
                            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Student Table */}
        <div className="mb-8">
          <StudentTable section={selectedSection} showAll={showAllStats} onShowAllChange={setShowAllStats} />
        </div>

        {/* Bottom Section - Two Side Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformerCard />
          <StreakCard />
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
