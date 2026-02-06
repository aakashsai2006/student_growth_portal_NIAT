import { useNavigate } from 'react-router-dom'
import Card from './Card'

interface SubjectCardProps {
  name: string
  icon: React.ReactNode
  color: 'blue' | 'green' | 'purple' | 'orange'
  slug: string
}

const SubjectCard = ({ name, icon, color, slug }: SubjectCardProps) => {
  const navigate = useNavigate()

  const gradients = {
    blue: 'from-blue-400 to-blue-600',
    green: 'from-green-400 to-green-600',
    purple: 'from-purple-400 to-purple-600',
    orange: 'from-orange-400 to-orange-600',
  }

  const bgColors = {
    blue: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50',
    green: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/30 dark:hover:bg-green-900/50',
    purple: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/30 dark:hover:bg-purple-900/50',
    orange: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/30 dark:hover:bg-orange-900/50',
  }

  return (
    <Card 
      hover 
      className={`${bgColors[color]} border border-transparent hover:border-gray-200`}
      padding="lg"
    >
      <div 
        className="flex flex-col items-center text-center cursor-pointer"
        onClick={() => navigate(`/roadmap/${slug}`)}
      >
        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradients[color]} flex items-center justify-center text-white shadow-lg mb-4`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Click to view roadmap →</p>
      </div>
    </Card>
  )
}

export default SubjectCard
