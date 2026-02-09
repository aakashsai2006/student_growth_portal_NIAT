import { useState, useEffect } from 'react'
import AdminBadge from './AdminBadge'

interface Student {
  id: string
  name: string
  email: string
  section: string
  streak: number
  targets: number
  completedTopics: number
  lastActive: string
  createdAt: string
}

interface StudentTableProps {
  section: string
  showAll: boolean
  onShowAllChange: (showAll: boolean) => void
}

const API_URL = 'https://student-growth-portal-backend.onrender.com/api'

const StudentTable = ({ section, showAll, onShowAllChange }: StudentTableProps) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch students from API
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true)
        console.log('Fetching students from:', `${API_URL}/admin/students`)
        const response = await fetch(`${API_URL}/admin/students`)
        console.log('Response status:', response.status)
        if (!response.ok) {
          const errorText = await response.text()
          console.error('Error response:', errorText)
          throw new Error('Failed to fetch students')
        }
        const data = await response.json()
        console.log('Students fetched:', data)
        setStudents(data)
        setError('')
      } catch (err) {
        console.error('Error fetching students:', err)
        setError('Failed to load students')
      } finally {
        setLoading(false)
      }
    }
    fetchStudents()
  }, [])

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSection = showAll || student.section === section

    return matchesSearch && matchesSection
  })

  const getStreakColor = (streak: number) => {
    if (streak >= 15) return 'green'
    if (streak >= 10) return 'blue'
    if (streak >= 5) return 'orange'
    return 'gray'
  }

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-12 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-sky-600 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-500 dark:text-gray-400">Loading students...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-12 text-center">
        <p className="text-red-500">{error}</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Student Management
            </h2>
            <button
              onClick={() => onShowAllChange(!showAll)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                showAll
                  ? 'bg-sky-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {showAll ? 'All Sections' : `Section ${section}`}
            </button>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by name, email, or student ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-colors"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Student ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Email
              </th>
              {showAll && (
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Section
                </th>
              )}
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Streak
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Targets
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Completed
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-white">
                  {student.id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                  {student.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                  {student.email}
                </td>
                {showAll && (
                  <td className="px-6 py-4">
                    <AdminBadge variant="default" color="blue">
                      {student.section}
                    </AdminBadge>
                  </td>
                )}
                <td className="px-6 py-4">
                  <AdminBadge variant="streak" color={getStreakColor(student.streak)}>
                    {student.streak}d
                  </AdminBadge>
                </td>
                <td className="px-6 py-4">
                  <AdminBadge variant="target" color="blue">
                    {student.targets}
                  </AdminBadge>
                </td>
                <td className="px-6 py-4">
                  <AdminBadge variant="default" color="green">
                    {student.completedTopics}
                  </AdminBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No students found matching your criteria.
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentTable
