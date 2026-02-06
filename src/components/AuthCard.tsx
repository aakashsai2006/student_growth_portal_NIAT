import { ReactNode } from 'react'
import Card from './Card'

interface AuthCardProps {
  children: ReactNode
  title: string
  subtitle?: string
}

const AuthCard = ({ children, title, subtitle }: AuthCardProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 gradient-bg">
      <Card className="w-full max-w-md" padding="lg">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img 
            src="https://res.cloudinary.com/dubzowouz/image/upload/v1770234124/mFIkzYPq6RfSy0if-b9eU2cfQbCC1aER3bxSxZr9Z1_H48qDgvpmjXQLHif-TI3zviRZmOsv_Q_s900-c-k-c0x00ffffff-no-rj_vxmal3.jpg" 
            alt="NIAT Logo" 
            className="h-20 w-auto object-contain"
          />
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-500 dark:text-gray-400 text-sm">{subtitle}</p>
          )}
        </div>

        {/* Form Content */}
        {children}
      </Card>
    </div>
  )
}

export default AuthCard
