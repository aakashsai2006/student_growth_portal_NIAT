import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Navbar, Card, RoadmapItem } from '../components'
import { useRoadmap } from '../context/RoadmapContext'
import { approvalsAPI, authAPI, subjectsAPI } from '../services/api'

interface ApprovalRequest {
  _id: string
  subject: string
  subTopic: string
  requestType: 'target' | 'completed'
  status: 'pending' | 'approved' | 'rejected'
}

interface ApprovedTarget {
  subTopic: string
  moduleName: string
  subject: string
  status: 'target' | 'completed'
}

interface ApiSubject {
  _id: string
  name: string
  topics: string[]
  color: 'blue' | 'green' | 'purple' | 'orange'
}

// Map slug to display name
const subjectNames: Record<string, string> = {
  'react-js': 'React JS',
  'node-js': 'Node JS',
  'gen-ai': 'Gen AI',
  'dba': 'DSA'
}

const Roadmap = () => {
  const { subject } = useParams<{ subject: string }>()
  const { roadmapData } = useRoadmap()
  const currentRoadmap = subject ? roadmapData[subject] : null
  const [approvalRequests, setApprovalRequests] = useState<ApprovalRequest[]>([])
  const [approvedTargets, setApprovedTargets] = useState<ApprovedTarget[]>([])
  const [apiSubject, setApiSubject] = useState<ApiSubject | null>(null)

  // Get the display name for the subject - prefer API name over hardcoded
  const subjectDisplayName = apiSubject?.name || (subject ? (subjectNames[subject] || subject) : '')

  // Fetch subject data from API
  const fetchApiSubject = useCallback(async () => {
    if (!subject) return
    try {
      const subjects = await subjectsAPI.getAll()
      // Find subject by matching slug or name
      const found = subjects.find((s: ApiSubject) => 
        s.name.toLowerCase().replace(/\s+/g, '-') === subject.toLowerCase() ||
        s.name.toLowerCase() === subject.toLowerCase()
      )
      if (found) {
        setApiSubject(found)
      }
    } catch (error) {
      console.error('Error fetching subject from API:', error)
    }
  }, [subject])

  // Fetch approval requests
  const fetchApprovalRequests = useCallback(async () => {
    try {
      const requests = await approvalsAPI.getMyRequests()
      setApprovalRequests(requests)
    } catch (error) {
      console.error('Error fetching approval requests:', error)
    }
  }, [])

  // Fetch approved targets from server
  const fetchApprovedTargets = useCallback(async () => {
    try {
      const userData = await authAPI.getMe()
      if (userData && userData.targets) {
        setApprovedTargets(userData.targets)
      }
    } catch (error) {
      console.error('Error fetching approved targets:', error)
    }
  }, [])

  // Fetch all data
  const fetchAllData = useCallback(() => {
    fetchApprovalRequests()
    fetchApprovedTargets()
  }, [fetchApprovalRequests, fetchApprovedTargets])

  // Initial fetch
  useEffect(() => {
    fetchAllData()
    fetchApiSubject()
  }, [fetchAllData, fetchApiSubject])

  // Poll for updates every 3 seconds to reflect approval changes immediately
  useEffect(() => {
    const interval = setInterval(() => {
      fetchAllData()
    }, 3000)

    return () => clearInterval(interval)
  }, [fetchAllData])

  // Get pending requests for a specific topic
  const getPendingRequestsForTopic = (subTopic: string) => {
    return approvalRequests.filter(
      r => r.subTopic === subTopic && r.subject === subjectDisplayName
    )
  }

  // Get the status for a topic (from approved targets or default to not-started)
  const getStatusForTopic = (subTopic: string): 'not-started' | 'target' | 'completed' => {
    const approvedTarget = approvedTargets.find(
      t => t.subTopic === subTopic && t.subject === subjectDisplayName
    )
    if (approvedTarget) {
      return approvedTarget.status
    }
    return 'not-started'
  }

  // Callback when request is created - refresh both requests and targets
  const handleRequestCreated = () => {
    fetchApprovalRequests()
  }

  // Build modules list - prioritize API topics over static roadmap
  const getModules = () => {
    // If we have API topics, use them
    if (apiSubject && apiSubject.topics && apiSubject.topics.length > 0) {
      return apiSubject.topics.map((topic: string) => ({
        subTopic: topic,
        moduleName: apiSubject.name,
        status: 'not-started' as const
      }))
    }
    // Fall back to static roadmap data
    if (currentRoadmap && currentRoadmap.modules) {
      return currentRoadmap.modules
    }
    return []
  }

  const modules = getModules()
  const roadmapTitle = apiSubject?.name || currentRoadmap?.title || subject

  // Show not found if no data from either source
  if (!currentRoadmap && !apiSubject) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <Card padding="lg" className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Subject Not Found</h2>
          <Link to="/dashboard" className="text-indigo-600 hover:text-indigo-700 font-medium">
            ← Back to Dashboard
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/dashboard" 
            className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">📘 {roadmapTitle} Road Map</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Track your progress through the learning path</p>
        </div>

        {/* Status Legend */}
        <Card className="mb-6" padding="md">
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Status Legend:</span>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gray-400"></span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Not Started</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span className="text-sm text-gray-600 dark:text-gray-400">In Progress (Pending Approval)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Target (Approved)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Completed (Approved)</span>
            </div>
          </div>
        </Card>

        {/* Roadmap Items */}
        <div className="space-y-4">
          {modules.length > 0 ? (
            modules.map((item, index) => (
              <RoadmapItem
                key={index}
                subTopic={item.subTopic}
                moduleName={item.moduleName}
                subject={subjectDisplayName}
                status={getStatusForTopic(item.subTopic)}
                pendingRequests={getPendingRequestsForTopic(item.subTopic)}
                onStatusChange={() => {}}
                onRequestCreated={handleRequestCreated}
              />
            ))
          ) : (
            <Card padding="lg" className="text-center">
              <p className="text-gray-500 dark:text-gray-400">No topics added yet. Ask your admin to add topics for this subject.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

export default Roadmap
