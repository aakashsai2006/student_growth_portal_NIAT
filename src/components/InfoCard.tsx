interface InfoCardProps {
  title: string
  content: string
  description: string
  tint: 'blue' | 'pink' | 'green'
}

const tintStyles = {
  blue: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
  pink: 'bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800',
  green: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
}

const InfoCard = ({ title, content, description, tint }: InfoCardProps) => {
  return (
    <div className={`rounded-xl border p-5 transition-colors ${tintStyles[tint]}`}>
      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">{title}</h3>
      <p className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{content}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
    </div>
  )
}

export default InfoCard
