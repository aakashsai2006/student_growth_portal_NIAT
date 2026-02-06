import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard, Button, Input } from '../components'

// Admin credentials
const ADMIN_EMAIL = 'mentor@nxt.com'
const ADMIN_PASSWORD = 'Niat@2026'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    general: '',
  })

  // Clear any stale admin session when reaching login page
  useEffect(() => {
    localStorage.removeItem('nxtwave_admin')
  }, [])

  const validateEmail = (email: string): string => {
    if (!email) return 'Email is required'
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) return 'Please enter a valid email address'
    return ''
  }

  const validatePassword = (password: string): string => {
    if (!password) return 'Password is required'
    if (password.length < 6) return 'Password must be at least 6 characters'
    return ''
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData({ ...formData, email: value })
    setErrors({ ...errors, email: validateEmail(value) })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData({ ...formData, password: value })
    setErrors({ ...errors, password: validatePassword(value) })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const emailError = validateEmail(formData.email)
    const passwordError = validatePassword(formData.password)
    
    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError, general: '' })
      return
    }
    
    // Validate admin credentials
    if (formData.email !== ADMIN_EMAIL || formData.password !== ADMIN_PASSWORD) {
      setErrors({ email: '', password: '', general: 'Invalid admin credentials' })
      return
    }
    
    // Store admin session
    localStorage.setItem('nxtwave_admin', 'true')
    navigate('/admin')
  }

  return (
    <AuthCard 
      title="NIAT"
      subtitle="Admin Portal"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Input
            label="Admin Email"
            type="email"
            placeholder="admin@nxtwave.com"
            value={formData.email}
            onChange={handleEmailChange}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        <div>
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handlePasswordChange}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            }
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        <div className="text-right">
          <button type="button" className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">
            Forgot password?
          </button>
        </div>

        {errors.general && (
          <p className="text-center text-sm text-red-500 bg-red-50 dark:bg-red-900/20 py-2 px-4 rounded-lg">{errors.general}</p>
        )}

        <Button type="submit" fullWidth size="lg">
          Login as Admin
        </Button>

        <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
          Not an admin?{' '}
          <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold">
            Back to Portal Selection
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}

export default AdminLogin
