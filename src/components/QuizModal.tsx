import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { getQuizForTopic, QuizQuestion } from '../data/quizData'

interface QuizModalProps {
  isOpen: boolean
  topicName: string
  onPass: () => void
  onClose: () => void
}

const QuizModal = ({ isOpen, topicName, onPass, onClose }: QuizModalProps) => {
  const [mounted, setMounted] = useState(false)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  // Function to load new random questions
  const loadNewQuestions = useCallback(() => {
    // getQuizForTopic already returns 5 random questions from the pool
    const quizQuestions = getQuizForTopic(topicName)
    setQuestions(quizQuestions)
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setShowResults(false)
    setCorrectCount(0)
  }, [topicName])

  useEffect(() => {
    if (isOpen) {
      // Load new random questions when opened
      loadNewQuestions()
    }
  }, [isOpen, loadNewQuestions])

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = optionIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate results
      let correct = 0
      questions.forEach((q, i) => {
        if (selectedAnswers[i] === q.correctIndex) {
          correct++
        }
      })
      setCorrectCount(correct)
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleRetry = () => {
    // Load completely new random questions for retry
    loadNewQuestions()
  }

  const handleSuccess = () => {
    onPass()
    onClose()
  }

  const passed = correctCount >= 3

  if (!isOpen || !mounted) return null

  return createPortal(
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {!showResults ? (
          <>
            {/* Quiz Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Quick Quiz</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{topicName}</p>
              </div>
              <button 
                onClick={onClose} 
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Question {currentQuestion + 1} of {questions.length}</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                  {selectedAnswers.filter(a => a !== undefined).length} answered
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            {questions[currentQuestion] && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  {questions[currentQuestion].question}
                </h3>
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelectAnswer(index)}
                      className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                        selectedAnswers[currentQuestion] === index
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full mr-3 text-sm font-medium ${
                        selectedAnswers[currentQuestion] === index
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  currentQuestion === 0
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  selectedAnswers[currentQuestion] === undefined
                    ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Results */}
            <div className="text-center">
              <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${
                passed 
                  ? 'bg-green-100 dark:bg-green-900/30' 
                  : 'bg-red-100 dark:bg-red-900/30'
              }`}>
                {passed ? (
                  <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              
              <h2 className={`text-2xl font-bold mb-2 ${
                passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {passed ? 'Congratulations! 🎉' : 'Keep Learning! 📚'}
              </h2>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                You got <span className="font-bold">{correctCount}</span> out of <span className="font-bold">{questions.length}</span> correct
                {passed ? '. Topic completed!' : '. You need at least 3 correct answers.'}
              </p>

              {/* Score breakdown */}
              <div className="grid grid-cols-5 gap-2 mb-6">
                {questions.map((q, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded-lg text-center text-sm font-medium ${
                      selectedAnswers[i] === q.correctIndex
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                    }`}
                  >
                    Q{i + 1}
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                {passed ? (
                  <button
                    onClick={handleSuccess}
                    className="flex-1 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors"
                  >
                    Complete Topic ✓
                  </button>
                ) : (
                  <>
                    <button
                      onClick={onClose}
                      className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      Close
                    </button>
                    <button
                      onClick={handleRetry}
                      className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Try Again
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  )
}

export default QuizModal
