import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { RoadmapProvider } from './context/RoadmapContext'
import { ThemeProvider } from './context/ThemeContext'
import { UserProvider } from './context/UserContext'
import PortalSelection from './pages/PortalSelection'
import Login from './pages/Login'
import AdminLogin from './pages/AdminLogin'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Roadmap from './pages/Roadmap'

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <RoadmapProvider>
          <Router>
            <Routes>
              <Route path="/" element={<PortalSelection />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/student-login" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/roadmap/:subject" element={<Roadmap />} />
            </Routes>
          </Router>
        </RoadmapProvider>
      </UserProvider>
    </ThemeProvider>
  )
}

export default App
