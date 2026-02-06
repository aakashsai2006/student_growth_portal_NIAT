interface Performer {
  rank: number
  name: string
  studentId: string
  progress: number
}

const topPerformers: Performer[] = []

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-400'
    case 2:
      return 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
    case 3:
      return 'bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-400'
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
  }
}

const getProgressColor = (progress: number) => {
  if (progress >= 80) return 'text-green-600 dark:text-green-400'
  if (progress >= 60) return 'text-blue-600 dark:text-blue-400'
  if (progress >= 40) return 'text-orange-600 dark:text-orange-400'
  return 'text-red-600 dark:text-red-400'
}

const PerformerCard = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/50 rounded-lg flex items-center justify-center">
          <svg
            className="w-5 h-5 text-yellow-600 dark:text-yellow-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Top Performers
        </h3>
      </div>

      <div className="space-y-3">
        {topPerformers.map((performer) => (
          <div
            key={performer.studentId}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${getRankStyle(
                  performer.rank
                )}`}
              >
                {performer.rank}
              </span>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  {performer.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {performer.studentId}
                </p>
              </div>
            </div>
            <span className={`text-sm font-semibold ${getProgressColor(performer.progress)}`}>
              {performer.progress}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PerformerCard
