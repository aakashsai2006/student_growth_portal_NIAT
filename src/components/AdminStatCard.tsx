interface AdminStatCardProps {
  title: string
  value: string | number
  note: string
  color: 'blue' | 'orange' | 'green' | 'purple'
  icon: React.ReactNode
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-900/30',
    icon: 'bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-400',
    note: 'text-blue-600 dark:text-blue-400',
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-900/30',
    icon: 'bg-orange-100 dark:bg-orange-800 text-orange-600 dark:text-orange-400',
    note: 'text-orange-600 dark:text-orange-400',
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-900/30',
    icon: 'bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-400',
    note: 'text-green-600 dark:text-green-400',
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-900/30',
    icon: 'bg-purple-100 dark:bg-purple-800 text-purple-600 dark:text-purple-400',
    note: 'text-purple-600 dark:text-purple-400',
  },
}

const AdminStatCard = ({ title, value, note, color, icon }: AdminStatCardProps) => {
  const styles = colorStyles[color]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800 dark:text-white">{value}</p>
          <p className={`text-sm mt-2 font-medium ${styles.note}`}>{note}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${styles.icon}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default AdminStatCard
