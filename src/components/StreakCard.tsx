interface StreakHolder {
  rank: number
  name: string
  studentId: string
  streak: number
}

const highestStreaks: StreakHolder[] = []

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

const getStreakColor = (streak: number) => {
  if (streak >= 15) return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/50'
  if (streak >= 10) return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50'
  if (streak >= 5) return 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/50'
  return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700'
}

const StreakCard = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/50 rounded-lg flex items-center justify-center">
          <svg
            className="w-5 h-5 text-orange-600 dark:text-orange-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Highest Streaks
        </h3>
      </div>

      <div className="space-y-3">
        {highestStreaks.map((holder) => (
          <div
            key={holder.studentId}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${getRankStyle(
                  holder.rank
                )}`}
              >
                {holder.rank}
              </span>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  {holder.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {holder.studentId}
                </p>
              </div>
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${getStreakColor(
                holder.streak
              )}`}
            >
              {holder.streak} days
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StreakCard
