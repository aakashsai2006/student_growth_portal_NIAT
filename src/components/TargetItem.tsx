import Card from './Card'

interface TargetItemProps {
  subTopic: string
  moduleName: string
  subject: string
  color: 'blue' | 'green' | 'purple' | 'orange'
}

const TargetItem = ({ subTopic, moduleName, subject, color }: TargetItemProps) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700',
    green: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700',
    purple: 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:border-purple-700',
    orange: 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-700',
  }

  const dotColors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
  }

  return (
    <Card className="flex items-center gap-4 hover:shadow-md transition-shadow" padding="md">
      <div className={`w-3 h-3 rounded-full ${dotColors[color]}`}></div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-800 dark:text-white truncate">{subTopic}</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{moduleName}</p>
      </div>
      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${colorClasses[color]}`}>
        {subject}
      </span>
    </Card>
  )
}

export default TargetItem
