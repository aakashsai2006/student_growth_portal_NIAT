import { useNavigate } from 'react-router-dom'

const PortalSelection = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden p-4 bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      {/* Background blur effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-400/30 dark:bg-sky-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400/30 dark:bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-xl p-8 transition-colors">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img 
              src="https://res.cloudinary.com/dubzowouz/image/upload/v1770234124/mFIkzYPq6RfSy0if-b9eU2cfQbCC1aER3bxSxZr9Z1_H48qDgvpmjXQLHif-TI3zviRZmOsv_Q_s900-c-k-c0x00ffffff-no-rj_vxmal3.jpg" 
              alt="NIAT Logo" 
              className="w-20 h-20 rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-2">
            NIAT
          </h1>

          {/* Subtitle */}
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            <span className="text-sky-600 dark:text-sky-400 font-semibold">Student Growth Portal</span>
          </p>

          {/* Buttons */}
          <div className="space-y-4">
            {/* Admin Portal Button */}
            <button
              onClick={() => navigate('/admin-login')}
              className="w-full group relative flex items-center justify-between px-6 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-xl text-white font-semibold shadow-lg hover:shadow-sky-500/30 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                {/* Shield Icon */}
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>Admin Portal</span>
              </div>
              {/* Arrow Icon */}
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>

            {/* Student Portal Button */}
            <button
              onClick={() => navigate('/student-login')}
              className="w-full group relative flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-500 to-sky-500 rounded-xl text-white font-semibold shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                {/* Graduation Cap Icon */}
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                  />
                </svg>
                <span>Student Portal</span>
              </div>
              {/* Arrow Icon */}
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-8">
            © 2026 NIAT. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PortalSelection
