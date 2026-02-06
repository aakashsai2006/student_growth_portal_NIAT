import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard, Button, Input } from '../components'
import { authAPI } from '../services/api'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    niatId: '',
    password: '',
  })
  const [errors, setErrors] = useState({
    niatId: '',
    general: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  // Clear any stale session data when reaching login page
  useEffect(() => {
    localStorage.removeItem('nxtwave_token')
    localStorage.removeItem('nxtwave_user')
  }, [])

  const validateNiatId = (id: string): string => {
    if (!id) return 'NIAT ID is required'
    if (!id.startsWith('N24H01')) return 'NIAT ID must start with N24H01'
    return ''
  }

  const handleNiatIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase()
    setFormData({ ...formData, niatId: value })
    setErrors({ ...errors, niatId: validateNiatId(value) })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const niatIdError = validateNiatId(formData.niatId)
    
    if (niatIdError) {
      setErrors({ ...errors, niatId: niatIdError })
      return
    }
    
    setIsLoading(true)
    setErrors({ niatId: '', general: '' })
    
    try {
      await authAPI.login(formData.niatId, formData.password)
      navigate('/dashboard')
      // Auto reload after login
      window.location.reload()
    } catch (error: any) {
      setErrors({ ...errors, general: error.message || 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard 
      title="NIAT"
      subtitle="Student Growth Portal"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Input
            label="NIAT ID"
            type="text"
            placeholder="N24H01XXXX"
            value={formData.niatId}
            onChange={handleNiatIdChange}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            }
          />
          {errors.niatId && (
            <p className="mt-1 text-sm text-red-500">{errors.niatId}</p>
          )}
        </div>

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          }
        />

        <div className="text-right">
          <button type="button" className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">
            Forgot password?
          </button>
        </div>

        {errors.general && (
          <p className="text-sm text-red-500 text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{errors.general}</p>
        )}

        <Button type="submit" fullWidth size="lg" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>

        <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold">
            Sign Up
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}

export default Login
