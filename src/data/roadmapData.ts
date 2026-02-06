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

export const roadmapData: RoadmapData = {
  'react-js': {
    title: 'React JS',
    color: 'blue',
    modules: [
      { subTopic: 'Introduction to React JS', moduleName: 'Module 1: Getting Started', status: 'completed' },
      { subTopic: 'Components and Props', moduleName: 'Module 1: Getting Started', status: 'completed' },
      { subTopic: 'Lists & Keys', moduleName: 'Module 2: Core Concepts', status: 'target' },
      { subTopic: 'State & Events', moduleName: 'Module 2: Core Concepts', status: 'target' },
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
      { subTopic: 'Introduction to Node.js', moduleName: 'Module 1: Fundamentals', status: 'completed' },
      { subTopic: 'NPM and Package Management', moduleName: 'Module 1: Fundamentals', status: 'completed' },
      { subTopic: 'File System Module', moduleName: 'Module 2: Core Modules', status: 'target' },
      { subTopic: 'HTTP Module', moduleName: 'Module 2: Core Modules', status: 'not-started' },
      { subTopic: 'Express.js Basics', moduleName: 'Module 3: Express Framework', status: 'not-started' },
      { subTopic: 'Middleware', moduleName: 'Module 3: Express Framework', status: 'not-started' },
      { subTopic: 'REST APIs', moduleName: 'Module 4: API Development', status: 'not-started' },
      { subTopic: 'Database Integration', moduleName: 'Module 5: Databases', status: 'not-started' },
    ],
  },
  'gen-ai': {
    title: 'Gen AI',
    color: 'purple',
    modules: [
      { subTopic: 'Introduction to AI/ML', moduleName: 'Module 1: Foundations', status: 'completed' },
      { subTopic: 'Neural Networks Basics', moduleName: 'Module 1: Foundations', status: 'target' },
      { subTopic: 'Large Language Models', moduleName: 'Module 2: LLMs', status: 'not-started' },
      { subTopic: 'Prompt Engineering', moduleName: 'Module 2: LLMs', status: 'not-started' },
      { subTopic: 'OpenAI API', moduleName: 'Module 3: APIs', status: 'not-started' },
      { subTopic: 'Building AI Applications', moduleName: 'Module 4: Projects', status: 'not-started' },
    ],
  },
  'dba': {
    title: 'DBA',
    color: 'orange',
    modules: [
      { subTopic: 'Database Fundamentals', moduleName: 'Module 1: Basics', status: 'completed' },
      { subTopic: 'SQL Queries', moduleName: 'Module 1: Basics', status: 'completed' },
      { subTopic: 'Database Design', moduleName: 'Module 2: Design', status: 'target' },
      { subTopic: 'Normalization', moduleName: 'Module 2: Design', status: 'target' },
      { subTopic: 'Indexing and Performance', moduleName: 'Module 3: Optimization', status: 'not-started' },
      { subTopic: 'Backup and Recovery', moduleName: 'Module 4: Administration', status: 'not-started' },
      { subTopic: 'NoSQL Databases', moduleName: 'Module 5: NoSQL', status: 'not-started' },
    ],
  },
}

// Helper function to get all targets
export const getAllTargets = () => {
  const targets: Array<{ subTopic: string; moduleName: string; subject: string; color: 'blue' | 'green' | 'purple' | 'orange' }> = []
  
  Object.entries(roadmapData).forEach(([_, data]) => {
    data.modules
      .filter(m => m.status === 'target')
      .forEach(m => {
        targets.push({
          subTopic: m.subTopic,
          moduleName: m.moduleName,
          subject: data.title,
          color: data.color,
        })
      })
  })
  
  return targets
}

// Helper function to get stats
export const getStats = () => {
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
