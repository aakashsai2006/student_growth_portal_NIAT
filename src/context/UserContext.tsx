import { createContext, useContext, useState, ReactNode } from 'react'
import { authAPI } from '../services/api'

interface UserProfile {
  name: string
  email: string
  niatId: string
  section?: string
  profilePic: string | null
}

interface UserContextType {
  user: UserProfile
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>
  signOut: () => void
  isAuthenticated: boolean
  refreshUser: () => void
}

const defaultUser: UserProfile = {
  name: 'Student',
  email: '',
  niatId: '',
  section: '',
  profilePic: null
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('nxtwave_user')
      if (saved) {
        const parsed = JSON.parse(saved)
        // Handle API response format
        return {
          name: parsed.name || parsed.niatId || 'Student',
          email: parsed.email || '',
          niatId: parsed.niatId || '',
          section: parsed.section || '',
          profilePic: parsed.profilePic || null
        }
      }
      return defaultUser
    } catch (error) {
      console.error('Error loading user from localStorage:', error)
      return defaultUser
    }
  })

  const updateProfile = async (updates: Partial<UserProfile>) => {
    // Call API to update profile in MongoDB
    const updatedData = await authAPI.updateProfile(updates)
    
    // Only update local state after successful API call
    setUser(prev => {
      const newUser = { 
        ...prev, 
        name: updatedData.name || prev.name,
        email: updatedData.email || prev.email,
        profilePic: updatedData.profilePic !== undefined ? updatedData.profilePic : prev.profilePic
      }
      localStorage.setItem('nxtwave_user', JSON.stringify(newUser))
      return newUser
    })
  }

  const changePassword = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    try {
      await authAPI.changePassword(currentPassword, newPassword)
      return true
    } catch (error: any) {
      console.error('Error changing password:', error)
      throw error
    }
  }

  const refreshUser = () => {
    try {
      const saved = localStorage.getItem('nxtwave_user')
      if (saved) {
        const parsed = JSON.parse(saved)
        setUser({
          name: parsed.name || parsed.niatId || 'Student',
          email: parsed.email || '',
          niatId: parsed.niatId || '',
          section: parsed.section || '',
          profilePic: parsed.profilePic || null
        })
      }
    } catch (error) {
      console.error('Error refreshing user:', error)
    }
  }

  const signOut = () => {
    // Clear user session and auth tokens
    localStorage.removeItem('nxtwave_user')
    localStorage.removeItem('nxtwave_token')
    setUser(defaultUser)
    window.location.href = '/'
  }

  const isAuthenticated = !!user.niatId && !!localStorage.getItem('nxtwave_token')

  return (
    <UserContext.Provider value={{ user, updateProfile, changePassword, signOut, isAuthenticated, refreshUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
