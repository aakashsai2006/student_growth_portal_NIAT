import { useState, useEffect, useRef } from 'react'
import Card from './Card'
import Confetti from './Confetti'
import { approvalsAPI } from '../services/api'

interface ApprovalRequest {
  _id: string
  requestType: 'target' | 'completed'
  status: 'pending' | 'approved' | 'rejected'
}

interface RoadmapItemProps {
  subTopic: string
  moduleName: string
  subject: string
  status: 'not-started' | 'target' | 'completed'
  pendingRequests?: ApprovalRequest[]
  onStatusChange: (status: 'not-started' | 'target' | 'completed') => void
  onRequestCreated?: () => void
}

const RoadmapItem = ({ 
  subTopic, 
  moduleName, 
  subject,
  status, 
  pendingRequests = [],
  onStatusChange,
  onRequestCreated 
}: RoadmapItemProps) => {
  const [showConfetti, setShowConfetti] = useState(false)
  const [loading, setLoading] = useState<'target' | 'completed' | null>(null)
  const prevStatusRef = useRef(status)
  const confettiShownRef = useRef(false)

  // Show confetti when status changes to 'completed' (approval came through)
  // Only show once per topic to prevent re-triggering from polling
  useEffect(() => {
    if (status === 'completed' && prevStatusRef.current !== 'completed' && !confettiShownRef.current) {
      setShowConfetti(true)
      confettiShownRef.current = true
    }
    prevStatusRef.current = status
  }, [status])

  // Check for pending requests
  const pendingTarget = pendingRequests.find(r => r.requestType === 'target' && r.status === 'pending')
  const pendingCompleted = pendingRequests.find(r => r.requestType === 'completed' && r.status === 'pending')

  const handleTargetClick = async () => {
    if (status === 'target') {
      // Already a target, allow changing back to not-started
      onStatusChange('not-started')
      return
    }

    if (pendingTarget) {
      // Already has a pending request
      return
    }

    try {
      setLoading('target')
      await approvalsAPI.createRequest(subject, subTopic, moduleName, 'target')
      onRequestCreated?.()
    } catch (error: any) {
      console.error('Error creating target request:', error)
      alert(error.message || 'Failed to submit request')
    } finally {
      setLoading(null)
    }
  }

  const handleCompletedClick = async () => {
    if (status === 'completed') {
      // Already completed, allow changing back
      onStatusChange('not-started')
      return
    }

    if (pendingCompleted) {
      // Already has a pending request
      return
    }

    try {
      setLoading('completed')
      await approvalsAPI.createRequest(subject, subTopic, moduleName, 'completed')
      onRequestCreated?.()
    } catch (error: any) {
      console.error('Error creating completed request:', error)
      alert(error.message || 'Failed to submit request')
    } finally {
      setLoading(null)
    }
  }

  // Show confetti when status becomes completed
  const handleStatusUpdate = (newStatus: 'not-started' | 'target' | 'completed') => {
    if (newStatus === 'completed' && status !== 'completed') {
      setShowConfetti(true)
    }
    onStatusChange(newStatus)
  }

  // Determine button states
  const getTargetButtonClass = () => {
    if (pendingTarget) {
      return 'bg-yellow-500 text-white shadow-lg shadow-yellow-200 dark:shadow-yellow-900 animate-pulse'
    }
    if (status === 'target') {
      return 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900'
    }
    return 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50'
  }

  const getCompletedButtonClass = () => {
    if (pendingCompleted) {
      return 'bg-yellow-500 text-white shadow-lg shadow-yellow-200 dark:shadow-yellow-900 animate-pulse'
    }
    if (status === 'completed') {
      return 'bg-green-600 text-white shadow-lg shadow-green-200 dark:shadow-green-900'
    }
    return 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/50'
  }

  return (
    <>
      <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" padding="md">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{subTopic}</h3>
          {(pendingTarget || pendingCompleted) && (
            <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
              ⏳ Waiting for admin approval
            </p>
          )}
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => handleStatusUpdate('not-started')}
            disabled={!!pendingTarget || !!pendingCompleted}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              status === 'not-started'
                ? 'bg-gray-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            } ${(pendingTarget || pendingCompleted) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Not Started
          </button>
          <button
            onClick={handleTargetClick}
            disabled={loading === 'target' || (!!pendingTarget && status !== 'target')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${getTargetButtonClass()} ${loading === 'target' ? 'opacity-50 cursor-wait' : ''}`}
          >
            {loading === 'target' ? 'Submitting...' : pendingTarget ? 'In Progress' : 'Target'}
          </button>
          <button
            onClick={handleCompletedClick}
            disabled={loading === 'completed' || (!!pendingCompleted && status !== 'completed')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${getCompletedButtonClass()} ${loading === 'completed' ? 'opacity-50 cursor-wait' : ''}`}
          >
            {loading === 'completed' ? 'Submitting...' : pendingCompleted ? 'In Progress' : 'Completed'}
          </button>
        </div>
      </Card>

      <Confetti
        isActive={showConfetti}
        duration={5000}
        onComplete={() => setShowConfetti(false)}
      />
    </>
  )
}

export default RoadmapItem
