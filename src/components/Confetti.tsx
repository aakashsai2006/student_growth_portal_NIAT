import { useEffect, useState, useRef } from 'react'
import { createPortal } from 'react-dom'

interface ConfettiProps {
  isActive: boolean
  duration?: number
  onComplete?: () => void
}

interface Particle {
  id: number
  x: number
  y: number
  rotation: number
  color: string
  size: number
  speedX: number
  speedY: number
  rotationSpeed: number
  shape: 'circle' | 'square' | 'star'
}

const colors = [
  '#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff',
  '#5f27cd', '#00d2d3', '#ff9f43', '#10ac84', '#ee5a24',
  '#f368e0', '#0abde3', '#ffeaa7', '#dfe6e9', '#a29bfe'
]

const Confetti = ({ isActive, duration = 5000, onComplete }: ConfettiProps) => {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)
  const onCompleteRef = useRef(onComplete)
  const hasTriggeredRef = useRef(false)

  // Keep the ref updated
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    if (!isActive) {
      setParticles([])
      hasTriggeredRef.current = false
      return
    }

    // Prevent re-triggering if already running
    if (hasTriggeredRef.current) return
    hasTriggeredRef.current = true

    // Create initial particles
    const createParticles = () => {
      const newParticles: Particle[] = []
      for (let i = 0; i < 150; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: -20 - Math.random() * 100,
          rotation: Math.random() * 360,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 8 + Math.random() * 12,
          speedX: (Math.random() - 0.5) * 8,
          speedY: 2 + Math.random() * 4,
          rotationSpeed: (Math.random() - 0.5) * 10,
          shape: ['circle', 'square', 'star'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'star'
        })
      }
      setParticles(newParticles)
    }

    createParticles()

    // Animation loop
    const animate = () => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.speedX,
        y: p.y + p.speedY,
        rotation: p.rotation + p.rotationSpeed,
        speedY: p.speedY + 0.1 // gravity
      })))
    }

    const animationInterval = setInterval(animate, 16)

    // Stop after exactly 5 seconds
    const timeout = setTimeout(() => {
      clearInterval(animationInterval)
      setParticles([])
      hasTriggeredRef.current = false
      onCompleteRef.current?.()
    }, duration)

    return () => {
      clearInterval(animationInterval)
      clearTimeout(timeout)
    }
  }, [isActive, duration])

  if (!isActive || !mounted || particles.length === 0) return null

  const renderShape = (particle: Particle) => {
    const style: React.CSSProperties = {
      position: 'absolute',
      left: particle.x,
      top: particle.y,
      transform: `rotate(${particle.rotation}deg)`,
      pointerEvents: 'none'
    }

    if (particle.shape === 'circle') {
      return (
        <div
          key={particle.id}
          style={{
            ...style,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            backgroundColor: particle.color
          }}
        />
      )
    }

    if (particle.shape === 'square') {
      return (
        <div
          key={particle.id}
          style={{
            ...style,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color
          }}
        />
      )
    }

    // Star shape
    return (
      <svg
        key={particle.id}
        style={style}
        width={particle.size}
        height={particle.size}
        viewBox="0 0 24 24"
        fill={particle.color}
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    )
  }

  return createPortal(
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 99999 }}
    >
      {/* Celebration text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center animate-bounce">
          <div className="text-6xl mb-2">🎉</div>
          <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
            Topic Completed!
          </div>
        </div>
      </div>
      
      {/* Confetti particles */}
      {particles.map(renderShape)}
    </div>,
    document.body
  )
}

export default Confetti
