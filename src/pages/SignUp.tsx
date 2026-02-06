import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard, Button, Input } from '../components'
import { authAPI } from '../services/api'

const SignUp = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    niatId: '',
    section: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({
    name: '',
    niatId: '',
    section: '',
    email: '',
    password: '',
    confirmPassword: '',
    general: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const sections = ['IB-1', 'IB-2', 'IB-3', 'IB-4', 'IB-5', 'IB-6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S10', 'S11', 'S12']

  const validateName = (name: string): string => {
    if (!name) return 'Name is required'
    if (name.length < 2) return 'Name must be at least 2 characters'
    return ''
  }

  const validateNiatId = (id: string): string => {
    if (!id) return 'NIAT ID is required'
    if (!id.startsWith('N24H01')) return 'NIAT ID must start with N24H01'
    return ''
  }

  const validateSection = (section: string): string => {
    if (!section) return 'Section is required'
    return ''
  }

  const validateEmail = (email: string): string => {
    if (!email) return 'Email is required'
    if (!email.includes('@gmail.com')) return 'Email must be a Gmail address (@gmail.com)'
    // Check valid email format
    const emailRegex = /^[^\s@]+@gmail\.com$/
    if (!emailRegex.test(email)) return 'Please enter a valid Gmail address'
    return ''
  }

  const validatePassword = (password: string): string => {
    if (!password) return 'Password is required'
    if (password.length < 6) return 'Password must be at least 6 characters'
    if (password.length > 16) return 'Password cannot exceed 16 characters'
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one capital letter'
    if (/\s/.test(password)) return 'Password cannot contain spaces'
    // Only allow letters, numbers, @ and _
    if (!/^[a-zA-Z0-9@_]+$/.test(password)) return 'Password can only contain letters, numbers, @ and _'
    return ''
  }

  const validateConfirmPassword = (confirmPassword: string, password: string): string => {
    if (!confirmPassword) return 'Please confirm your password'
    if (confirmPassword !== password) return 'Passwords do not match'
    return ''
  }

  const handleNiatIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase()
    setFormData({ ...formData, niatId: value })
    setErrors({ ...errors, niatId: validateNiatId(value) })
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData({ ...formData, name: value })
    setErrors({ ...errors, name: validateName(value) })
  }

  const handleSectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setFormData({ ...formData, section: value })
    setErrors({ ...errors, section: validateSection(value) })
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase()
    setFormData({ ...formData, email: value })
    setErrors({ ...errors, email: validateEmail(value) })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData({ ...formData, password: value })
    setErrors({ 
      ...errors, 
      password: validatePassword(value),
      confirmPassword: formData.confirmPassword ? validateConfirmPassword(formData.confirmPassword, value) : ''
    })
  }

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFormData({ ...formData, confirmPassword: value })
    setErrors({ ...errors, confirmPassword: validateConfirmPassword(value, formData.password) })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const nameError = validateName(formData.name)
    const niatIdError = validateNiatId(formData.niatId)
    const sectionError = validateSection(formData.section)
    const emailError = validateEmail(formData.email)
    const passwordError = validatePassword(formData.password)
    const confirmPasswordError = validateConfirmPassword(formData.confirmPassword, formData.password)
    
    if (nameError || niatIdError || sectionError || emailError || passwordError || confirmPasswordError) {
      setErrors({
        name: nameError,
        niatId: niatIdError,
        section: sectionError,
        email: emailError,
        password: passwordError,
        confirmPassword: confirmPasswordError,
        general: '',
      })
      return
    }
    
    setIsLoading(true)
    setErrors({ name: '', niatId: '', section: '', email: '', password: '', confirmPassword: '', general: '' })
    
    try {
      await authAPI.register(formData.name, formData.niatId, formData.email, formData.password, formData.section)
      navigate('/dashboard')
    } catch (error: any) {
      setErrors({ ...errors, general: error.message || 'Registration failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard 
      title="NIAT"
      subtitle="Create your account"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Input
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleNameChange}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            }
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>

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

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Section
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <select
              value={formData.section}
              onChange={handleSectionChange}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
            >
              <option value="">Select your section</option>
              {sections.map((section) => (
                <option key={section} value={section}>
                  {section}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {errors.section && (
            <p className="mt-1 text-sm text-red-500">{errors.section}</p>
          )}
        </div>

        <div>
          <Input
            label="Email"
            type="email"
            placeholder="yourname@gmail.com"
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
            label="Create Password"
            type="password"
            placeholder="Create a strong password"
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
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Max 16 chars, 1 capital letter, only @ and _ symbols allowed
          </p>
        </div>

        <div>
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleConfirmPasswordChange}
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            }
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
          )}
        </div>

        {errors.general && (
          <p className="text-sm text-red-500 text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{errors.general}</p>
        )}

        <Button type="submit" fullWidth size="lg" disabled={isLoading}>
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </Button>

        <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </AuthCard>
  )
}

export default SignUp
