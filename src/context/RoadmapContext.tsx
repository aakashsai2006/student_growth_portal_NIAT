import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { targetsAPI } from '../services/api'

export interface RoadmapModule {
  subTopic: string
  moduleName: string
  status: 'not-started' | 'target' | 'completed'
}

export interface SubjectRoadmap {
  title: string
  color: 'blue' | 'green' | 'purple' | 'orange'
  modules: RoadmapModule[]
}

export interface RoadmapData {
  [key: string]: SubjectRoadmap
}

export interface StreakData {
  currentStreak: number
  lastCompletionDate: string | null // ISO date string (YYYY-MM-DD)
  completedToday: boolean
}

const getDateString = (date: Date = new Date()) => {
  return date.toISOString().split('T')[0]
}

const getDaysDifference = (date1: string, date2: string): number => {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffTime = Math.abs(d2.getTime() - d1.getTime())
  return Math.floor(diffTime / (1000 * 60 * 60 * 24))
}

const loadStreakFromStorage = (): StreakData => {
  try {
    const stored = localStorage.getItem('nxtwave_streak')
    if (stored) {
      const data = JSON.parse(stored) as StreakData
      const today = getDateString()
      
      // Check if streak should be broken (more than 1 day gap = 2 days without activity)
      if (data.lastCompletionDate) {
        const daysDiff = getDaysDifference(data.lastCompletionDate, today)
        
        if (daysDiff > 1) {
          // Streak is broken - reset
          return { currentStreak: 0, lastCompletionDate: null, completedToday: false }
        } else if (daysDiff === 1) {
          // Yesterday was last completion, streak continues but not completed today yet
          return { ...data, completedToday: false }
        } else if (daysDiff === 0) {
          // Same day, streak already counted for today
          return { ...data, completedToday: true }
        }
      }
      return data
    }
    return { currentStreak: 0, lastCompletionDate: null, completedToday: false }
  } catch (error) {
    console.error('Error loading streak from localStorage:', error)
    return { currentStreak: 0, lastCompletionDate: null, completedToday: false }
  }
}

const initialRoadmapData: RoadmapData = {
  'react-js': {
    title: 'React JS',
    color: 'blue',
    modules: [
      { subTopic: 'Introduction to React JS', moduleName: 'Module 1: Getting Started', status: 'not-started' },
      { subTopic: 'Components and Props', moduleName: 'Module 1: Getting Started', status: 'not-started' },
      { subTopic: 'Lists & Keys', moduleName: 'Module 2: Core Concepts', status: 'not-started' },
      { subTopic: 'State & Events', moduleName: 'Module 2: Core Concepts', status: 'not-started' },
      { subTopic: 'Common Mistakes', moduleName: 'Module 2: Core Concepts', status: 'not-started' },
      { subTopic: 'Conditional Rendering', moduleName: 'Module 3: Advanced Rendering', status: 'not-started' },
      { subTopic: 'State Hook | Part 2 - V3', moduleName: 'Module 4: Hooks', status: 'not-started' },
      { subTopic: 'State Hook | Part 3', moduleName: 'Module 4: Hooks', status: 'not-started' },
      { subTopic: 'On Demand Session', moduleName: 'Module 4: Hooks', status: 'not-started' },
      { subTopic: 'Debugging using Developer Tools', moduleName: 'Module 5: Debugging', status: 'not-started' },
      { subTopic: 'On Demand Session - 2', moduleName: 'Module 5: Debugging', status: 'not-started' },
      { subTopic: 'Effect Hook and Rules of Hooks - V2', moduleName: 'Module 6: Effect Hook', status: 'not-started' },
      { subTopic: 'Effect Hook | Part 2 - V2', moduleName: 'Module 6: Effect Hook', status: 'not-started' },
      { subTopic: 'Making API Call with Hooks', moduleName: 'Module 6: Effect Hook', status: 'not-started' },
      { subTopic: 'Schedulers with Hooks Debugging using Developer Tools | Part 2', moduleName: 'Module 6: Effect Hook', status: 'not-started' },
      { subTopic: 'React Under the Hood', moduleName: 'Module 7: Advanced', status: 'not-started' },
      { subTopic: 'Routing using React Router', moduleName: 'Module 8: Routing', status: 'not-started' },
      { subTopic: 'Routing using React-Router | Part 2', moduleName: 'Module 8: Routing', status: 'not-started' },
      { subTopic: 'Common Mistakes | Part 2', moduleName: 'Module 8: Routing', status: 'not-started' },
      { subTopic: 'Authentication & Authorization', moduleName: 'Module 9: Auth', status: 'not-started' },
      { subTopic: 'Authentication & Authorization | Part 2', moduleName: 'Module 9: Auth', status: 'not-started' },
      { subTopic: 'Common Mistakes | Part 3', moduleName: 'Module 9: Auth', status: 'not-started' },
      { subTopic: 'Authentication & Authorization | Part 4', moduleName: 'Module 9: Auth', status: 'not-started' },
      { subTopic: 'Sorting Products', moduleName: 'Module 10: Projects', status: 'not-started' },
      { subTopic: 'Third-Party Packages', moduleName: 'Module 10: Projects', status: 'not-started' },
      { subTopic: 'React Context', moduleName: 'Module 11: Context', status: 'not-started' },
      { subTopic: 'React Context | Part 2', moduleName: 'Module 11: Context', status: 'not-started' },
      { subTopic: 'React Context | Part 3', moduleName: 'Module 11: Context', status: 'not-started' },
      { subTopic: 'React Context - 4', moduleName: 'Module 11: Context', status: 'not-started' },
    ],
  },
  'node-js': {
    title: 'Node JS',
    color: 'green',
    modules: [
      { subTopic: 'Introduction to Node JS', moduleName: '', status: 'not-started' },
      { subTopic: 'Introduction to Node JS | Part 2', moduleName: '', status: 'not-started' },
      { subTopic: 'Hypertext Transfer Protocol (HTTP)', moduleName: '', status: 'not-started' },
      { subTopic: 'Introduction to Express JS', moduleName: '', status: 'not-started' },
      { subTopic: 'Introduction to Express JS | Part 2', moduleName: '', status: 'not-started' },
      { subTopic: 'Introduction to Express JS | Part 3', moduleName: '', status: 'not-started' },
      { subTopic: 'REST APIs', moduleName: '', status: 'not-started' },
      { subTopic: 'Debugging Common Errors', moduleName: '', status: 'not-started' },
      { subTopic: 'Debugging Common Errors | Part 2', moduleName: '', status: 'not-started' },
      { subTopic: 'Authentication', moduleName: '', status: 'not-started' },
      { subTopic: 'Authentication | Part 2', moduleName: '', status: 'not-started' },
      { subTopic: 'Authentication | Part 3', moduleName: '', status: 'not-started' },
      { subTopic: 'File Systems and Streams', moduleName: '', status: 'not-started' },
    ],
  },
  'gen-ai': {
    title: 'Gen AI',
    color: 'purple',
    modules: [
      { subTopic: 'Introduction to Generative AI', moduleName: '', status: 'not-started' },
      { subTopic: 'Generative AI in Action', moduleName: '', status: 'not-started' },
      { subTopic: 'Working with Files', moduleName: '', status: 'not-started' },
      { subTopic: 'Exploring Gen AI Capabilities', moduleName: '', status: 'not-started' },
      { subTopic: 'Power of Generative AI in Business Applications', moduleName: '', status: 'not-started' },
      { subTopic: 'Productivity Power-Up with AI Tools', moduleName: '', status: 'not-started' },
      { subTopic: 'Prompt Engineering Fundamentals', moduleName: '', status: 'not-started' },
      { subTopic: 'Building Social Media Content Automation Workflow', moduleName: '', status: 'not-started' },
      { subTopic: 'Advanced Prompt Engineering', moduleName: '', status: 'not-started' },
      { subTopic: 'AI News Summarizer using n8n | Part 1', moduleName: '', status: 'not-started' },
      { subTopic: 'AI News Summarizer using n8n | Part 2', moduleName: '', status: 'not-started' },
      { subTopic: 'Mastering Image Generation', moduleName: '', status: 'not-started' },
      { subTopic: 'Setting Up Your Kaggle Environment', moduleName: '', status: 'not-started' },
      { subTopic: 'Mastering Image Generation with Stable Diffusion', moduleName: '', status: 'not-started' },
      { subTopic: 'Mastering AI Audio Generation - Part 1', moduleName: '', status: 'not-started' },
      { subTopic: 'Building No-Code Applications with AI', moduleName: '', status: 'not-started' },
      { subTopic: 'Mastering AI Audio Generation using F5-TTS', moduleName: '', status: 'not-started' },
      { subTopic: 'Introduction to AI Agents', moduleName: '', status: 'not-started' },
      { subTopic: 'Building a Learning Path Generator', moduleName: '', status: 'not-started' },
      { subTopic: 'Build Your Own AI Shopping Assistant | Part 1', moduleName: '', status: 'not-started' },
      { subTopic: 'Build Your Own AI Shopping Assistant | Part 2', moduleName: '', status: 'not-started' },
      { subTopic: 'Building an Agent with Memory', moduleName: '', status: 'not-started' },
      { subTopic: 'Introduction to Model Context Protocol', moduleName: '', status: 'not-started' },
    ],
  },
  'dba': {
    title: 'DSA',
    color: 'orange',
    modules: [
      { subTopic: 'C++ Basics', moduleName: '', status: 'not-started' },
      { subTopic: 'C++ STL', moduleName: '', status: 'not-started' },
      { subTopic: 'Complexity Analysis', moduleName: '', status: 'not-started' },
      { subTopic: 'Maths Basics', moduleName: '', status: 'not-started' },
      { subTopic: 'Pseudo Code', moduleName: '', status: 'not-started' },
      { subTopic: 'Recursions', moduleName: '', status: 'not-started' },
      { subTopic: 'Sorting', moduleName: '', status: 'not-started' },
      { subTopic: 'Arrays', moduleName: '', status: 'not-started' },
      { subTopic: 'Binary Search', moduleName: '', status: 'not-started' },
      { subTopic: 'Linked List', moduleName: '', status: 'not-started' },
      { subTopic: 'Strings', moduleName: '', status: 'not-started' },
      { subTopic: 'Hashing', moduleName: '', status: 'not-started' },
      { subTopic: 'Sliding Windows and Two Pointers', moduleName: '', status: 'not-started' },
      { subTopic: 'Stack and Queues', moduleName: '', status: 'not-started' },
      { subTopic: 'Binary Tree', moduleName: '', status: 'not-started' },
      { subTopic: 'Binary Search Trees', moduleName: '', status: 'not-started' },
      { subTopic: 'Heaps', moduleName: '', status: 'not-started' },
      { subTopic: 'Bit Manipulation', moduleName: '', status: 'not-started' },
      { subTopic: 'Linked List', moduleName: '', status: 'not-started' },
      { subTopic: 'Greedy', moduleName: '', status: 'not-started' },
      { subTopic: 'DP-1', moduleName: '', status: 'not-started' },
      { subTopic: 'DP-2', moduleName: '', status: 'not-started' },
    ],
  },
}

interface RoadmapContextType {
  roadmapData: RoadmapData
  streakData: StreakData
  updateModuleStatus: (subjectSlug: string, moduleIndex: number, status: 'not-started' | 'target' | 'completed') => Promise<void>
  getAllTargets: () => Array<{ subTopic: string; moduleName: string; subject: string; color: 'blue' | 'green' | 'purple' | 'orange'; subjectSlug: string; moduleIndex: number }>
  getStats: () => { targetTopics: number; completedTopics: number; totalTopics: number; completionRate: number }
  syncAllTargetsToMongoDB: () => Promise<void>
}

const RoadmapContext = createContext<RoadmapContextType | undefined>(undefined)

export const RoadmapProvider = ({ children }: { children: ReactNode }) => {
  const [roadmapData, setRoadmapData] = useState<RoadmapData>(initialRoadmapData)
  const [streakData, setStreakData] = useState<StreakData>(loadStreakFromStorage)

  // Save streak to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('nxtwave_streak', JSON.stringify(streakData))
    } catch (error) {
      console.error('Error saving streak to localStorage:', error)
    }
  }, [streakData])

  // Check streak validity on mount and daily
  useEffect(() => {
    const checkStreak = () => {
      const today = getDateString()
      if (streakData.lastCompletionDate) {
        const daysDiff = getDaysDifference(streakData.lastCompletionDate, today)
        if (daysDiff > 1) {
          // Streak broken - more than 1 day gap
          setStreakData({ currentStreak: 0, lastCompletionDate: null, completedToday: false })
        } else if (daysDiff === 1 && streakData.completedToday) {
          // New day started, reset completedToday flag
          setStreakData(prev => ({ ...prev, completedToday: false }))
        }
      }
    }
    
    checkStreak()
    // Check every hour for day changes
    const interval = setInterval(checkStreak, 60 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const updateModuleStatus = async (subjectSlug: string, moduleIndex: number, status: 'not-started' | 'target' | 'completed') => {
    // Get current status before updating
    const currentModule = roadmapData[subjectSlug]?.modules[moduleIndex]
    const subject = roadmapData[subjectSlug]?.title
    const wasTarget = currentModule?.status === 'target'
    const isCompletingTarget = wasTarget && status === 'completed'
    const isAddingTarget = status === 'target'

    // Update local state first
    setRoadmapData(prev => {
      const newData = { ...prev }
      if (newData[subjectSlug]) {
        newData[subjectSlug] = {
          ...newData[subjectSlug],
          modules: newData[subjectSlug].modules.map((m, i) => 
            i === moduleIndex ? { ...m, status } : m
          )
        }
      }
      return newData
    })

    // Sync with MongoDB - only if user is authenticated
    const token = localStorage.getItem('nxtwave_token')
    if (token && currentModule) {
      try {
        if (isAddingTarget) {
          // Add target to MongoDB
          try {
            await targetsAPI.add(
              currentModule.subTopic,
              currentModule.moduleName,
              subject || 'Unknown',
              'target'
            )
            console.log('Target added to MongoDB:', currentModule.subTopic)
          } catch (addError: any) {
            // If target already exists, that's okay
            if (!addError.message?.includes('already exists')) {
              throw addError
            }
            console.log('Target already exists in MongoDB')
          }
        } else if (wasTarget) {
          // Remove or update target in MongoDB
          const targets = await targetsAPI.getAll()
          const existingTarget = targets.find(
            (t: any) => t.subTopic === currentModule.subTopic && t.moduleName === currentModule.moduleName
          )
          if (existingTarget) {
            if (status === 'completed') {
              await targetsAPI.update(existingTarget._id, 'completed')
              console.log('Target marked completed in MongoDB:', currentModule.subTopic)
            } else if (status === 'not-started') {
              await targetsAPI.remove(existingTarget._id)
              console.log('Target removed from MongoDB:', currentModule.subTopic)
            }
          }
        }
      } catch (error) {
        console.error('Error syncing target with MongoDB:', error)
      }
    }

      // Update streak for every completion in a day (more flexible)
      if (isCompletingTarget) {
        const today = getDateString()
        setStreakData(prev => {
          // If lastCompletionDate is today, increment streak again
          if (prev.lastCompletionDate === today) {
            console.log('Streak incremented again for today:', today)
            return {
              ...prev,
              currentStreak: prev.currentStreak + 1,
              completedToday: true
            }
          } else {
            // New day, reset lastCompletionDate and increment streak
            console.log('Streak incremented for new day:', today)
            return {
              currentStreak: prev.currentStreak + 1,
              lastCompletionDate: today,
              completedToday: true
            }
          }
        })
      }
  }

  const getAllTargets = () => {
    const targets: Array<{ subTopic: string; moduleName: string; subject: string; color: 'blue' | 'green' | 'purple' | 'orange'; subjectSlug: string; moduleIndex: number }> = []
    
    Object.entries(roadmapData).forEach(([slug, data]) => {
      data.modules.forEach((m, index) => {
        if (m.status === 'target') {
          targets.push({
            subTopic: m.subTopic,
            moduleName: m.moduleName,
            subject: data.title,
            color: data.color,
            subjectSlug: slug,
            moduleIndex: index,
          })
        }
      })
    })
    
    return targets
  }

  const getStats = () => {
    let totalTopics = 0
    let completedTopics = 0
    let targetTopics = 0

    Object.values(roadmapData).forEach(data => {
      data.modules.forEach(m => {
        totalTopics++
        if (m.status === 'completed') completedTopics++
        if (m.status === 'target') targetTopics++
      })
    })

    const completionRate = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0

    return {
      targetTopics,
      completedTopics,
      totalTopics,
      completionRate,
    }
  }

  // Sync all current UI targets to MongoDB
  const syncAllTargetsToMongoDB = async () => {
    const token = localStorage.getItem('nxtwave_token')
    if (!token) {
      console.log('No token, skipping sync')
      return
    }

    try {
      // Get all targets from UI
      const allTargets: Array<{ subTopic: string; moduleName: string; subject: string; status: string }> = []
      
      Object.entries(roadmapData).forEach(([_slug, data]) => {
        data.modules.forEach(m => {
          if (m.status === 'target' || m.status === 'completed') {
            allTargets.push({
              subTopic: m.subTopic,
              moduleName: m.moduleName,
              subject: data.title,
              status: m.status
            })
          }
        })
      })

      console.log('Syncing targets to MongoDB:', allTargets.length, 'targets')
      
      // Use bulk update to sync all at once
      await targetsAPI.bulkUpdate(allTargets)
      console.log('All targets synced to MongoDB successfully!')
    } catch (error) {
      console.error('Error syncing all targets to MongoDB:', error)
      throw error
    }
  }

  return (
    <RoadmapContext.Provider value={{ roadmapData, streakData, updateModuleStatus, getAllTargets, getStats, syncAllTargetsToMongoDB }}>
      {children}
    </RoadmapContext.Provider>
  )
}

export const useRoadmap = () => {
  const context = useContext(RoadmapContext)
  if (context === undefined) {
    throw new Error('useRoadmap must be used within a RoadmapProvider')
  }
  return context
}
