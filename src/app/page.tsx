'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  CheckCircle2,
  XCircle,
  Trophy,
  BookOpen,
  Users,
  Share2,
  ArrowRight,
  ArrowLeft,
  Clock,
  Target,
  Award,
  Sparkles,
  Star,
  Heart,
  Zap,
  Medal,
  Crown,
  Flame,
  Lightbulb,
  Pencil,
  RefreshCw,
  Link2
} from 'lucide-react'
import { quizParts } from '@/lib/quiz-data'

type Screen = 'cover' | 'part' | 'all' | 'results'
type QuizMode = 'all' | 'part'
type Language = 'ar' | 'en'

// ═══════════════════════════════════════════════════════════════
// ⬇️ غيّر النصوص من هنا (لو عايز) ⬇️
// ═══════════════════════════════════════════════════════════════
const translations = {
  ar: {
    groupName: 'على الله حكايتنا 😴📚',
    groupNameShort: 'على الله حكايتنا',
    lectureTitle: 'بنك أسئلة العملي والشفوي - تغذية الرياضيين',
    quizTitle: 'امتحان تغذية الرياضيين',
    subtitle: 'امتحان شامل | 180 سؤال',
    questions: 'سؤال',
    unlimited: 'الوقت مفتوح',
    twoParts: '18 جزء',
    part1: 'الجزء الأول',
    part2: 'الجزء التاني',
    part1Desc: 'الأسئلة الشفوية - النماذج 1-10 (حالات وحسابات)',
    part2Desc: 'الأسئلة العملية - النماذج 11-18 (جداول ورسوم)',
    allQuestions: 'كل الأسئلة',
    preparedBy: 'إعداد',
    chooseLanguage: 'اختار اللغة',
    egyptianArabic: 'العامية المصرية',
    english: 'English',
    questionFrom: 'السؤال',
    from: 'من',
    multipleChoice: 'اختيار من متعدد',
    trueFalse: 'صح وغلط',
    imageQuestions: 'أسئلة مصورة',
    fillBlank: 'املأ الفراغات',
    matching: 'توصيل',
    correct: 'برافو! إجابة صحيحة',
    wrong: 'إجابة غلط',
    explanation: 'الشرح',
    previous: 'اللي فات',
    next: 'اللي بعده',
    yourResult: 'نتيجتك',
    excellent: 'جامد جداً!',
    veryGood: 'ممتاز!',
    good: 'كويس!',
    tryAgain: 'حاول تاني!',
    shareWhatsApp: 'شارك على واتساب',
    restartQuiz: 'امتحان تاني',
    prepared: 'إعداد:',
    modeAll: 'كل الأسئلة',
    modePart1: 'الجزء الأول',
    modePart2: 'الجزء التاني',
    part1Topics: 'تحميل الكربوهيدرات، الترطيب ومعدل العرق، خفض الوزن، المكملات، التوافر الطاقي، التغذية قبل المنافسة، الارتفاع، الإصابة، بدائل التغذية، النظام النباتي',
    part2Topics: 'تركيب الجسم (DXA)، الجليكوجين العضلي، تخليق بروتين العضلة، الأيض الطاقي وRER، تقرير الدم والحديد، التوافر الطاقي',
    chooseExam: 'اختار نوع الامتحان',
    comprehensiveExam: 'امتحان شامل',
    part1Title: 'الجزء الأول',
    part2Title: 'الجزء التاني',
    designedFor: 'صُمم بـ',
    forGroup: 'لمجموعة على الله حكايتنا 😴📚',
  },
  en: {
    groupName: 'Ali Allah Hikayatna 😴📚',
    groupNameShort: 'Ali Allah Hikayatna',
    lectureTitle: 'Practical & Oral Question Bank - Sports Nutrition',
    quizTitle: 'SPORTS NUTRITION QUIZ',
    subtitle: 'Comprehensive Quiz | 180 Questions',
    questions: 'Questions',
    unlimited: 'Unlimited',
    twoParts: '18 Parts',
    part1: 'Part 1',
    part2: 'Part 2',
    part1Desc: 'Oral Questions - Models 1-10 (Case Studies & Calculations)',
    part2Desc: 'Practical Questions - Models 11-18 (Tables & Figures)',
    allQuestions: 'All Questions',
    preparedBy: 'Prepared by',
    chooseLanguage: 'Choose Language',
    egyptianArabic: 'العامية المصرية',
    english: 'English',
    questionFrom: 'Question',
    from: 'of',
    multipleChoice: 'Multiple Choice',
    trueFalse: 'True/False',
    imageQuestions: 'Image Questions',
    fillBlank: 'Fill in the Blank',
    matching: 'Matching',
    correct: 'Correct! Well done!',
    wrong: 'Wrong answer',
    explanation: 'Explanation',
    previous: 'Previous',
    next: 'Next',
    yourResult: 'Your Result',
    excellent: 'Excellent!',
    veryGood: 'Very Good!',
    good: 'Good!',
    tryAgain: 'Try Again!',
    shareWhatsApp: 'Share on WhatsApp',
    restartQuiz: 'Restart Quiz',
    prepared: 'Prepared by:',
    modeAll: 'All Questions',
    modePart1: 'Part 1',
    modePart2: 'Part 2',
    part1Topics: 'Carbohydrate Loading, Hydration & Sweat Rate, Weight Making, Supplements, Energy Availability, Pre-Competition Fueling, Altitude, Injury, Exchange Lists, Vegan Athletes',
    part2Topics: 'Body Composition (DXA), Muscle Glycogen, Muscle Protein Synthesis, Energy Metabolism & RER, Blood Report & Iron, Energy Availability',
    chooseExam: 'Choose Exam Type',
    comprehensiveExam: 'Comprehensive Exam',
    part1Title: 'Part 1',
    part2Title: 'Part 2',
    designedFor: 'Designed with',
    forGroup: 'for Ali Allah Hikayatna 😴📚',
  }
}
// ═══════════════════════════════════════════════════════════════
// ⬆️ انتهى جزء النصوص ⬆️
// ═══════════════════════════════════════════════════════════════

// Color scheme
const colors = {
  primary: '#8b7355',
  secondary: '#a68b5b',
  accent: '#6b4423',
  gold: '#8b6914',
  bronze: '#7a5c3e',
  cream: '#f5f0e8',
  lightBrown: '#d4c4a8',
  lightBg: '#f5ebe0',
  success: '#2d6a4f',
  error: '#9d0208',
  gradientStart: '#e8d5c4',
  gradientMid: '#dec9b8',
  gradientEnd: '#d4bfab',
  gradientStartDark: '#d4c4a8',
  gradientEndDark: '#c4b498'
}

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

// Seeded random number generator
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

// Generate deterministic particles
const generateParticle = (index: number) => ({
  left: seededRandom(index * 7 + 1) * 100,
  top: seededRandom(index * 13 + 2) * 100,
  xAnim: seededRandom(index * 17 + 3) * 20 - 10,
  duration: 3 + seededRandom(index * 23 + 4) * 2,
  delay: seededRandom(index * 29 + 5) * 2,
})

// Generate deterministic confetti
const generateConfettiPiece = (index: number) => ({
  left: seededRandom(index * 11 + 100) * 100,
  xDrift: (seededRandom(index * 17 + 101) - 0.5) * 200,
  rotateDir: seededRandom(index * 19 + 102) > 0.5 ? 1 : -1,
  isCircle: seededRandom(index * 23 + 103) > 0.5,
  duration: 2 + seededRandom(index * 29 + 104) * 2,
  delay: seededRandom(index * 31 + 105) * 0.5,
})

// Floating particles component
const FloatingParticles = () => {
  const particles = useMemo(() => 
    [...Array(20)].map((_, i) => generateParticle(i)),
  [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: i % 3 === 0 ? '#8b6914' : i % 3 === 1 ? '#6b4423' : '#7a5c3e',
            left: `${p.left}%`,
            top: `${p.top}%`,
            opacity: 0.2
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.xAnim, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay
          }}
        />
      ))}
    </div>
  )
}

// Confetti component
const Confetti = ({ show }: { show: boolean }) => {
  const confettiPieces = useMemo(() => 
    [...Array(50)].map((_, i) => generateConfettiPiece(i)),
  [])

  if (!show) return null
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {confettiPieces.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3"
          style={{
            background: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'][i % 6],
            left: `${p.left}%`,
            top: '-10%',
            borderRadius: p.isCircle ? '50%' : '0%'
          }}
          animate={{
            y: [0, '110vh'],
            x: [0, p.xDrift],
            rotate: [0, 360 * p.rotateDir],
            opacity: [1, 0]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn'
          }}
        />
      ))}
    </div>
  )
}

// Progress ring component
const ProgressRing = ({ progress, size = 120, strokeWidth = 8 }: { progress: number, size?: number, strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={colors.accent}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ strokeDasharray: circumference }}
      />
    </svg>
  )
}

const levenshteinDistance = (a: string, b: string): number => {
  const matrix: number[][] = []
  for (let i = 0; i <= b.length; i++) matrix[i] = [i]
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        )
      }
    }
  }
  return matrix[b.length][a.length]
}

const similarity = (a: string, b: string): number => {
  if (!a.length || !b.length) return 0
  const maxLen = Math.max(a.length, b.length)
  return ((maxLen - levenshteinDistance(a, b)) / maxLen) * 100
}

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('cover')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({})
  const [matchingSelections, setMatchingSelections] = useState<Record<string, number[]>>({})
  const [fillBlankAnswers, setFillBlankAnswers] = useState<Record<string, string>>({})
  const [showHint, setShowHint] = useState(false)
  const [shakeFillBlank, setShakeFillBlank] = useState(false)
  const [selectedMatchTerm, setSelectedMatchTerm] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [partScores, setPartScores] = useState<Record<number, number>>({})
  const [selectedPart, setSelectedPart] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set())
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [questionStartTime, setQuestionStartTime] = useState(Date.now())
  const [quizMode, setQuizMode] = useState<QuizMode>('all')
  const [language, setLanguage] = useState<Language>('ar')
  const [quizStartTime, setQuizStartTime] = useState<number>(0)
  const [totalTimeSpent, setTotalTimeSpent] = useState<number>(0)
  const [shuffledLeftIndices, setShuffledLeftIndices] = useState<number[]>([])
  const [shuffledRightIndices, setShuffledRightIndices] = useState<number[]>([])

  const t = translations[language]

  // Fisher-Yates shuffle function
  const shuffleArray = (array: number[]) => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const allQuestions = useMemo(() => quizParts.flatMap(part => part.questions), [])

  const partStarts = useMemo(() => {
    let acc = 0
    return quizParts.map(part => {
      const start = acc
      acc += part.questions.length
      return start
    })
  }, [])

  const activePartIndex = currentScreen === 'all'
    ? Math.max(0, partStarts.findIndex((start, i) => currentQuestion >= start && currentQuestion < start + quizParts[i].questions.length))
    : selectedPart

  const currentQuiz = currentScreen === 'all' ? allQuestions : quizParts[selectedPart].questions
  const totalQuestions = quizMode === 'all' ? allQuestions.length : quizParts[selectedPart].questions.length
  const totalScore = score
  const percentage = Math.round((totalScore / totalQuestions) * 100)

  // Initialize shuffled indices when question changes
  useEffect(() => {
    const currentQ = currentQuiz[currentQuestion]
    if (currentQ?.type === 'matching' && currentQ.matchingItems) {
      const leftLen = currentQ.matchingItems.left.length
      const rightLen = currentQ.matchingItems.right.length
      setShuffledLeftIndices(shuffleArray(Array.from({ length: leftLen }, (_, i) => i)))
      setShuffledRightIndices(shuffleArray(Array.from({ length: rightLen }, (_, i) => i)))
    }
  }, [currentQuestion, currentScreen, currentQuiz])

  useEffect(() => {
    if (showAnswer) return
    const timer = setInterval(() => {
      setTimeLeft(Math.floor((Date.now() - questionStartTime) / 1000))
    }, 1000)
    return () => clearInterval(timer)
  }, [questionStartTime, showAnswer])

  const handleAnswerSelect = (answerIndex: number) => {
    if (showAnswer) return
    const questionKey = `${currentScreen}-${currentQuestion}`
    const currentQ = currentQuiz[currentQuestion]
    
    setSelectedAnswers(prev => ({ ...prev, [questionKey]: answerIndex }))
    setShowAnswer(true)
    setAnsweredQuestions(prev => new Set(prev).add(questionKey))
    
    const correct = answerIndex === currentQ.correctAnswer
    setIsCorrect(correct)
    
    if (correct) {
      setScore(prev => prev + 1)
      setPartScores(prev => ({ ...prev, [activePartIndex]: (prev[activePartIndex] || 0) + 1 }))
    }
  }

  const handleMatchingSelect = (leftIndex: number, rightIndex: number) => {
    if (showAnswer) return
    const questionKey = `${currentScreen}-${currentQuestion}`
    
    setMatchingSelections(prev => {
      const current = prev[questionKey] || []
      const newSelections = [...current]
      newSelections[leftIndex] = rightIndex
      return { ...prev, [questionKey]: newSelections }
    })
    setSelectedMatchTerm(null)
  }

  const handleMatchTermClick = (leftIndex: number) => {
    if (showAnswer) return
    const questionKey = `${currentScreen}-${currentQuestion}`
    const selections = matchingSelections[questionKey] || []
    
    if (selections[leftIndex] !== undefined) {
      setMatchingSelections(prev => {
        const current = prev[questionKey] || []
        const newSelections = [...current]
        newSelections[leftIndex] = undefined as unknown as number
        return { ...prev, [questionKey]: newSelections }
      })
      setSelectedMatchTerm(leftIndex)
    } else {
      setSelectedMatchTerm(leftIndex)
    }
  }

  const handleDefinitionClick = (rightIndex: number) => {
    if (showAnswer) return
    const questionKey = `${currentScreen}-${currentQuestion}`
    const selections = matchingSelections[questionKey] || []
    
    if (selectedMatchTerm === null) {
      const matchedTermIndex = selections.findIndex(s => s === rightIndex)
      if (matchedTermIndex !== -1) {
        setMatchingSelections(prev => {
          const current = prev[questionKey] || []
          const newSelections = [...current]
          newSelections[matchedTermIndex] = undefined as unknown as number
          return { ...prev, [questionKey]: newSelections }
        })
        setSelectedMatchTerm(matchedTermIndex)
      }
      return
    }
    
    if (selections.includes(rightIndex)) {
      const matchedTermIndex = selections.findIndex(s => s === rightIndex)
      if (matchedTermIndex !== -1 && matchedTermIndex !== selectedMatchTerm) {
        setMatchingSelections(prev => {
          const current = prev[questionKey] || []
          const newSelections = [...current]
          newSelections[matchedTermIndex] = undefined as unknown as number
          return { ...prev, [questionKey]: newSelections }
        })
      }
    }
    
    handleMatchingSelect(selectedMatchTerm, rightIndex)
  }

  const resetMatching = () => {
    const questionKey = `${currentScreen}-${currentQuestion}`
    setMatchingSelections(prev => ({ ...prev, [questionKey]: [] }))
    setSelectedMatchTerm(null)
  }

  const handleMatchingSubmit = () => {
    if (showAnswer) return
    const questionKey = `${currentScreen}-${currentQuestion}`
    const currentQ = currentQuiz[currentQuestion]
    const selections = matchingSelections[questionKey] || []
    
    if (currentQ.matchingItems && selections.length === currentQ.matchingItems.left.length && !selections.includes(undefined as unknown as number)) {
      setShowAnswer(true)
      setAnsweredQuestions(prev => new Set(prev).add(questionKey))
      
      const allCorrect = currentQ.matchingItems.correctMatches.every((correct, idx) => selections[idx] === correct)
      setIsCorrect(allCorrect)
      
      if (allCorrect) {
        setScore(prev => prev + 1)
        setPartScores(prev => ({ ...prev, [activePartIndex]: (prev[activePartIndex] || 0) + 1 }))
      }
    }
  }

  const handleFillBlankSubmit = () => {
    if (showAnswer) return
    const questionKey = `${currentScreen}-${currentQuestion}`
    const currentQ = currentQuiz[currentQuestion]
    const userAnswer = fillBlankAnswers[questionKey]?.trim().toLowerCase()
    
    if (userAnswer && userAnswer.length >= 3) {
      const correctEn = currentQ.options[currentQ.correctAnswer].toLowerCase().trim()
      const correctAr = currentQ.optionsAr[currentQ.correctAnswer].toLowerCase().trim()
      const simEn = similarity(userAnswer, correctEn)
      const simAr = similarity(userAnswer, correctAr)
      const correct = simEn >= 80 || simAr >= 80 ||
                      userAnswer === correctEn || userAnswer === correctAr
      
      if (!correct) {
        setShakeFillBlank(true)
        setTimeout(() => setShakeFillBlank(false), 500)
      }
      
      setShowAnswer(true)
      setAnsweredQuestions(prev => new Set(prev).add(questionKey))
      setIsCorrect(correct)
      setShowHint(false)
      
      if (correct) {
        setScore(prev => prev + 1)
        setPartScores(prev => ({ ...prev, [activePartIndex]: (prev[activePartIndex] || 0) + 1 }))
      }
    }
  }

  const handleNext = () => {
    if (currentQuestion < currentQuiz.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setShowAnswer(false)
      setIsCorrect(null)
      setQuestionStartTime(Date.now())
      setTimeLeft(0)
      setShowHint(false)
      setSelectedMatchTerm(null)
    } else {
      setTotalTimeSpent(Math.floor((Date.now() - quizStartTime) / 1000))
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
      setCurrentScreen('results')
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
      const questionKey = `${currentScreen}-${currentQuestion - 1}`
      setShowAnswer(answeredQuestions.has(questionKey))
      setIsCorrect(null)
    }
  }

  const handleStartQuiz = (mode: QuizMode, partIndex: number = 0) => {
    setSelectedPart(partIndex)
    setQuizMode(mode)
    setCurrentScreen(mode === 'all' ? 'all' : 'part')
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setMatchingSelections({})
    setFillBlankAnswers({})
    setShowAnswer(false)
    setScore(0)
    setPartScores({})
    setAnsweredQuestions(new Set())
    setIsCorrect(null)
    setQuestionStartTime(Date.now())
    setTimeLeft(0)
    setShowHint(false)
    setSelectedMatchTerm(null)
    setQuizStartTime(Date.now())
    setTotalTimeSpent(0)
  }

  const handleShareWhatsApp = () => {
    let gradeEmoji = ''
    if (percentage >= 90) gradeEmoji = '🏆'
    else if (percentage >= 70) gradeEmoji = '🌟'
    else if (percentage >= 50) gradeEmoji = '👍'
    else gradeEmoji = '💪'

    const partName = language === 'ar' ? quizParts[selectedPart].titleAr : quizParts[selectedPart].title
    const modeText = language === 'ar' 
      ? (quizMode === 'all' ? 'كل الأسئلة (18 جزء)' : partName)
      : (quizMode === 'all' ? 'All Questions (18 Parts)' : partName)

    if (language === 'ar') {
      let text = `🎓 *نتيجة امتحان Community Nutrition*\n\n` +
        `📚 *الوضع:* ${modeText}\n` +
        `${gradeEmoji} *النتيجة:* ${totalScore}/${totalQuestions} (${percentage}%)\n`
      
      if (quizMode === 'all') {
        text += quizParts.map((part, i) => `✅ ${part.titleAr}: ${partScores[i] || 0}/${part.questions.length}\n`).join('')
      }
      
      text += `\n📝 *إعداد:* Amr Rakha\n` +
        `📚 *مجموعة:* على الله حكايتنا 😴📚\n\n` +
        `🚀 جرب الامتحان الآن!`

      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
    } else {
      let text = `🎓 *Community Nutrition Quiz Result*\n\n` +
        `📚 *Mode:* ${modeText}\n` +
        `${gradeEmoji} *Score:* ${totalScore}/${totalQuestions} (${percentage}%)\n`
      
      if (quizMode === 'all') {
        text += quizParts.map((part, i) => `✅ ${part.title}: ${partScores[i] || 0}/${part.questions.length}\n`).join('')
      }
      
      text += `\n📝 *Prepared by:* Amr Rakha\n` +
        `📚 *Group:* Ali Allah Hikayatna 😴📚\n\n` +
        `🚀 Try the quiz now!`

      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
    }
  }

  const handleRestart = () => {
    setCurrentScreen('cover')
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setMatchingSelections({})
    setFillBlankAnswers({})
    setScore(0)
    setPartScores({})
    setShowAnswer(false)
    setAnsweredQuestions(new Set())
    setIsCorrect(null)
    setShowHint(false)
    setSelectedMatchTerm(null)
  }

  // Cover Screen
  if (currentScreen === 'cover') {
    return (
      <div 
        className="min-h-screen flex flex-col relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientMid} 50%, ${colors.gradientEnd} 100%)`
        }}
      >
        <FloatingParticles />
        <Confetti show={showConfetti} />
        
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute w-96 h-96 rounded-full opacity-10"
            style={{ 
              background: `radial-gradient(circle, ${colors.accent} 0%, transparent 70%)`,
              top: '-10%',
              right: '-10%'
            }}
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute w-80 h-80 rounded-full opacity-10"
            style={{ 
              background: `radial-gradient(circle, ${colors.gold} 0%, transparent 70%)`,
              bottom: '-10%',
              left: '-10%'
            }}
            animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        {/* Header */}
        <motion.header
          className="p-4 md:p-6 relative z-10"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <motion.div
              className="flex items-center gap-3"
              variants={fadeInUp}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <BookOpen className="w-7 h-7" style={{ color: colors.accent }} />
              </motion.div>
              <span className="font-bold text-lg md:text-xl text-stone-800">{t.lectureTitle}</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Badge className="bg-stone-800/10 text-stone-800 border border-stone-800/20 text-sm px-4 py-2 backdrop-blur-sm">
                <Users className="w-4 h-4 mr-2" />
                {t.groupName}
              </Badge>
            </motion.div>
          </div>
        </motion.header>

        {/* Floating Language Button */}
        <motion.button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="fixed top-[7rem] right-4 z-50 flex items-center gap-1.5 px-3 py-2 rounded-full shadow-lg transition-all duration-300"
          style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <img 
            src={language === 'ar' ? 'https://flagcdn.com/w40/eg.png' : 'https://flagcdn.com/w40/us.png'} 
            alt={language === 'ar' ? 'Egypt' : 'USA'}
            className="w-5 h-3.5 rounded-sm object-cover shadow-sm"
          />
          <span className="text-xs font-bold text-white">
            {language === 'ar' ? 'EN' : 'عربي'}
          </span>
        </motion.button>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center p-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="w-full max-w-2xl"
          >
            <Card className="bg-white/40 backdrop-blur-xl border border-stone-300/30 overflow-hidden">
              {/* Cover Section */}
              <div className="relative h-80 md:h-96 overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(45deg, ${colors.primary}, ${colors.secondary}, ${colors.accent}40)`
                  }}
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                
                {/* Decorative circles */}
                <motion.div
                  className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20"
                  style={{ background: colors.accent }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.3, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-10 right-10 w-24 h-24 rounded-full opacity-20"
                  style={{ background: colors.gold }}
                  animate={{ scale: [1.3, 1, 1.3], opacity: [0.2, 0.3, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                
                {/* Group image */}
                <motion.div 
                  className="absolute top-16 left-1/2 transform -translate-x-1/2 z-10 flex items-center justify-center"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <motion.img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/group-image.jpg`}
                    alt="Quiz Cover"
                    className="w-36 h-36 md:w-48 md:h-48 rounded-full border-4 border-amber-500 shadow-2xl object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                
                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-center"
                  >
                    <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-wide">
                      {t.quizTitle}
                    </h1>
                    <p className="text-white/80 text-sm md:text-base">
                      {t.subtitle}
                    </p>
                  </motion.div>
                </div>
              </div>

              <CardContent className="p-6 md:p-8 bg-gradient-to-b from-stone-100/50 to-transparent">

                {/* Stats Grid */}
                <motion.div
                  className="grid grid-cols-3 gap-4 mb-6"
                  variants={staggerContainer}
                >
                  {[
                    { icon: Target, label: `${allQuestions.length} ${t.questions}`, color: colors.accent },
                    { icon: Clock, label: t.unlimited, color: colors.gold },
                    { icon: Flame, label: t.twoParts, color: colors.bronze }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      variants={scaleIn}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="text-center p-4 rounded-2xl bg-stone-200/50 border border-stone-300/30 backdrop-blur-sm"
                    >
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                      >
                        <item.icon className="w-7 h-7 mx-auto mb-2" style={{ color: item.color }} />
                      </motion.div>
                      <p className="text-stone-800 font-medium text-sm">{item.label}</p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Author */}
                <motion.div
                  className="text-center mb-6"
                  variants={fadeInUp}
                >
                  <p className="text-stone-600 text-sm mb-2">{t.preparedBy}</p>
                  <motion.div
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-stone-200/50 border border-stone-300/30"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    >
                      <Award className="w-5 h-5" style={{ color: colors.accent }} />
                    </motion.div>
                    <span className="font-bold text-lg text-stone-800">Amr Rakha</span>
                  </motion.div>
                </motion.div>

                {/* Quiz Mode Selection */}
                <motion.div variants={scaleIn} className="space-y-4">
                  <div className="text-center mb-2">
                    <p className="text-stone-700 font-semibold text-lg">{t.chooseExam}</p>
                  </div>

                  {quizParts.map((part, partIndex) => {
                    const partColor = partIndex % 2 === 0 ? colors.accent : colors.gold
                    const partColor2 = partIndex % 2 === 0 ? colors.bronze : colors.primary
                    const hasFillBlank = part.questions.some(q => q.type === 'fill-blank')
                    const hasImages = part.questions.some(q => q.image)

                    return (
                      <motion.div
                        key={part.id}
                        whileHover={{ scale: 1.01, y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        className="cursor-pointer"
                        onClick={() => handleStartQuiz('part', partIndex)}
                      >
                        <div
                          className="p-4 rounded-2xl border-2 transition-all duration-300 relative overflow-hidden"
                          style={{
                            borderColor: partColor,
                            background: `linear-gradient(135deg, ${partColor}08, ${partColor}15)`
                          }}
                        >
                          <div
                            className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10"
                            style={{ background: partColor, transform: 'translate(30%, -30%)' }}
                          />

                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg"
                                  style={{ background: `linear-gradient(135deg, ${partColor}, ${partColor2})` }}
                                >
                                  {partIndex + 1}
                                </div>
                                <div>
                                  <h3 className="font-bold text-stone-800 text-lg">
                                    {language === 'ar' ? `الموديل ${partIndex + 1} - ${part.titleAr}` : `Model ${partIndex + 1} - ${part.title}`}
                                  </h3>
                                  <p className="text-xs text-stone-500">{language === 'ar' ? part.descAr : part.desc}</p>
                                </div>
                              </div>
                              <Badge
                                className="text-white font-bold px-3 py-1"
                                style={{ background: partColor }}
                              >
                                {part.questions.length} {t.questions}
                              </Badge>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: `${partColor}15`, color: partColor }}>
                                ✓ {t.multipleChoice}
                              </span>
                              {hasFillBlank && (
                                <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: `${partColor}15`, color: partColor }}>
                                  ✓ {t.fillBlank}
                                </span>
                              )}
                              {hasImages && (
                                <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: `${partColor}15`, color: partColor }}>
                                  ✓ {t.imageQuestions}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}

                  {/* Comprehensive Exam Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={() => handleStartQuiz('all')}
                      className="w-full h-14 text-white text-lg font-bold rounded-2xl shadow-2xl relative overflow-hidden group"
                      style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
                    >
                      <Sparkles className="w-5 h-5 mr-3 relative z-10" />
                      <span className="relative z-10">{t.comprehensiveExam} ({allQuestions.length} {t.questions})</span>
                      <ArrowRight className="w-5 h-5 ml-3 relative z-10" />
                    </Button>
                  </motion.div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </main>

        {/* Footer */}
        <motion.footer
          className="p-4 text-center relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-stone-600 text-sm">
            {t.designedFor} <Heart className="w-4 h-4 inline text-red-500" /> {t.forGroup}
          </p>
        </motion.footer>
      </div>
    )
  }

  // Results Screen
  if (currentScreen === 'results') {
    let grade = ''
    let gradeEmoji = ''
    let GradeIcon = Trophy

    if (percentage >= 90) {
      grade = t.excellent
      gradeEmoji = '🏆'
      GradeIcon = Crown
    } else if (percentage >= 70) {
      grade = t.veryGood
      gradeEmoji = '🌟'
      GradeIcon = Medal
    } else if (percentage >= 50) {
      grade = t.good
      gradeEmoji = '👍'
      GradeIcon = Star
    } else {
      grade = t.tryAgain
      gradeEmoji = '💪'
      GradeIcon = Zap
    }

    return (
      <div
        className="min-h-screen flex flex-col relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientMid} 50%, ${colors.gradientEnd} 100%)`
        }}
      >
        <FloatingParticles />
        <Confetti show={showConfetti} />
        
        <motion.header
          className="p-4 relative z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center max-w-4xl mx-auto">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Trophy className="w-10 h-10" style={{ color: colors.accent }} />
            </motion.div>
            <span className="font-bold text-2xl ml-3 text-stone-800">{t.yourResult}</span>
          </div>
        </motion.header>

        <main className="flex-1 flex items-center justify-center p-4 relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <Card className="bg-white/40 backdrop-blur-xl border border-stone-300/30 overflow-hidden">
              <CardContent className="p-8 text-center">
                {/* Score Circle */}
                <motion.div
                  className="relative w-44 h-44 mx-auto mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <ProgressRing progress={percentage} size={176} strokeWidth={12} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.p
                        className="text-5xl font-bold text-stone-800"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {percentage}%
                      </motion.p>
                      <p className="text-stone-600 text-sm">{totalScore}/{totalQuestions}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Grade */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-6"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full"
                    style={{
                      background: percentage >= 70 ? `${colors.success}20` : percentage >= 50 ? `${colors.gold}20` : `${colors.error}20`,
                      border: `2px solid ${percentage >= 70 ? colors.success : percentage >= 50 ? colors.gold : colors.error}`
                    }}
                  >
                    <GradeIcon className="w-6 h-6" style={{ color: percentage >= 70 ? colors.success : percentage >= 50 ? colors.gold : colors.error }} />
                    <span className="font-bold text-lg" style={{ color: percentage >= 70 ? colors.success : percentage >= 50 ? colors.gold : colors.error }}>
                      {gradeEmoji} {grade}
                    </span>
                  </motion.div>
                </motion.div>

                {/* Time Spent */}
                {totalTimeSpent > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35, type: 'spring', stiffness: 200 }}
                    className="mb-6"
                  >
                    <div 
                      className="relative overflow-hidden rounded-2xl border-2 shadow-sm p-5"
                      style={{
                        background: `linear-gradient(135deg, ${colors.cream} 0%, ${colors.lightBg} 50%, ${colors.lightBrown}30 100%)`,
                        borderColor: colors.gold
                      }}
                    >
                      <motion.div
                        className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-20"
                        style={{ background: colors.gold }}
                        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full opacity-15"
                        style={{ background: colors.accent }}
                        animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.25, 0.15] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      />
                      
                      <div className="relative flex items-center justify-center gap-2 mb-3">
                        <motion.div 
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                        >
                          <Clock className="w-5 h-5" style={{ color: colors.accent }} />
                        </motion.div>
                        <span 
                          className="font-semibold"
                          style={{ color: colors.accent }}
                        >
                          {language === 'ar' ? 'الوقت اللي خدته' : 'Time Spent'}
                        </span>
                      </div>
                      
                      <div className="relative flex items-center justify-center gap-3">
                        {Math.floor(totalTimeSpent / 60) > 0 && (
                          <>
                            <motion.div 
                              initial={{ scale: 0, rotate: -10 }}
                              animate={{ scale: 1, rotate: 0 }}
                              className="flex flex-col items-center"
                            >
                              <motion.div 
                                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                                style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.bronze})` }}
                                whileHover={{ scale: 1.05 }}
                              >
                                <span className="text-2xl font-bold text-white">
                                  {Math.floor(totalTimeSpent / 60)}
                                </span>
                              </motion.div>
                              <span 
                                className="text-xs font-medium mt-1.5"
                                style={{ color: colors.accent }}
                              >
                                {language === 'ar' ? 'دقيقة' : 'min'}
                              </span>
                            </motion.div>
                            
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.1 }}
                              className="flex flex-col items-center gap-1"
                            >
                              <div className="w-2 h-2 rounded-full" style={{ background: colors.gold }} />
                              <div className="w-2 h-2 rounded-full" style={{ background: colors.gold }} />
                            </motion.div>
                          </>
                        )}
                        
                        <motion.div 
                          initial={{ scale: 0, rotate: 10 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.15 }}
                          className="flex flex-col items-center"
                        >
                          <motion.div 
                            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                            style={{ background: `linear-gradient(135deg, ${colors.gold}, ${colors.primary})` }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <span className="text-2xl font-bold text-white">
                              {totalTimeSpent % 60}
                            </span>
                          </motion.div>
                          <span 
                            className="text-xs font-medium mt-1.5"
                            style={{ color: colors.gold }}
                          >
                            {language === 'ar' ? 'ثانية' : 'sec'}
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Score Details */}
                {quizMode === 'all' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mb-6 space-y-2"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {quizParts.map((part, partIndex) => (
                        <div key={part.id} className="flex justify-between items-center p-2.5 rounded-xl bg-stone-200/50">
                          <span className="text-stone-600 text-xs truncate pr-2">
                            {language === 'ar' ? `موديل ${partIndex + 1}` : `Model ${partIndex + 1}`}
                          </span>
                          <Badge style={{ background: partIndex % 2 === 0 ? colors.accent : colors.gold }} className="text-white">
                            {partScores[partIndex] || 0}/{part.questions.length}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-3"
                >
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={handleShareWhatsApp}
                      className="w-full h-12 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl"
                    >
                      <Share2 className="w-5 h-5 mr-2" />
                      {t.shareWhatsApp}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={handleRestart}
                      className="w-full h-12 text-white font-semibold rounded-xl"
                      style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      {t.restartQuiz}
                    </Button>
                  </motion.div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    )
  }

  // Quiz Screen
  const currentQ = currentQuiz[currentQuestion]
  const questionKey = `${currentScreen}-${currentQuestion}`
  const selectedAnswer = selectedAnswers[questionKey]

  return (
    <div 
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientMid} 50%, ${colors.gradientEnd} 100%)`
      }}
    >
      <FloatingParticles />
      <Confetti show={showConfetti} />
      
      {/* Header */}
      <motion.header
        className="p-4 md:p-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center gap-4 mb-4 px-5 py-3 rounded-2xl bg-stone-800/[0.02] border border-stone-800/15 backdrop-blur-[2px] w-fit mx-auto"
          >
            <div className="relative">
              <div 
                className="absolute -inset-1 rounded-full opacity-70"
                style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
              />
              <motion.img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/group-image.jpg`}
                alt="Group"
                className="relative w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15 }}
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <span 
                className="font-bold text-base"
                style={{ color: colors.accent }}
              >
                {t.groupName}
              </span>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3 h-3" style={{ color: colors.gold }} />
                <span className="text-stone-600 text-xs font-medium">{t.lectureTitle}</span>
              </div>
            </div>
          </motion.div>
          
          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-lg mx-auto"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-800/[0.03] border border-stone-800/10 backdrop-blur-[2px]">
                  <BookOpen className="w-4 h-4" style={{ color: colors.accent }} />
                  <span className="font-bold text-stone-800 text-sm">
                    {currentQuestion + 1} / {currentQuiz.length}
                  </span>
                </div>
                
                <Badge 
                  className="text-white px-3 py-1 text-xs font-semibold rounded-full shadow-md"
                  style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
                >
                  {language === 'ar'
                    ? `موديل ${activePartIndex + 1} - ${quizParts[activePartIndex].titleAr}`
                    : `Model ${activePartIndex + 1} - ${quizParts[activePartIndex].title}`}
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-800/[0.03] border border-stone-800/10 backdrop-blur-[2px]">
                <Clock className="w-4 h-4" style={{ color: colors.gold }} />
                <span className="font-bold text-stone-800 text-sm">{timeLeft}s</span>
              </div>
            </div>
            
            <div className="h-2 bg-stone-800/10 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${colors.accent}, ${colors.gold})`
                }}
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / currentQuiz.length) * 100}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-2xl"
        >
          <Card className="bg-white/40 backdrop-blur-xl border border-stone-300/30 overflow-hidden">
            <div 
              className="h-1"
              style={{
                background: `linear-gradient(90deg, ${colors.accent}, ${colors.gold}, ${colors.accent})`
              }}
            />
            
            <CardContent className="p-6 md:p-8 bg-gradient-to-b from-stone-100/50 to-transparent">
              {/* Question Type Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex justify-center mb-5"
              >
                <Badge 
                  className="text-white px-5 py-1.5 text-sm font-semibold rounded-full shadow-lg"
                  style={{ 
                    background: `linear-gradient(135deg, ${currentQ.type === 'multiple-choice' ? colors.accent : currentQ.type === 'true-false' ? colors.gold : currentQ.type === 'fill-blank' ? colors.bronze : currentQ.type === 'matching' ? '#6366f1' : colors.primary}, ${currentQ.type === 'multiple-choice' ? colors.bronze : currentQ.type === 'true-false' ? colors.accent : currentQ.type === 'fill-blank' ? colors.accent : currentQ.type === 'matching' ? '#8b5cf6' : colors.gold})`,
                    boxShadow: `0 4px 15px ${currentQ.type === 'multiple-choice' ? 'rgba(107, 66, 35, 0.3)' : 'rgba(139, 105, 20, 0.3)'}`
                  }}
                >
                  {currentQ.type === 'multiple-choice' ? t.multipleChoice : 
                   currentQ.type === 'true-false' ? t.trueFalse : 
                   currentQ.type === 'image' ? t.imageQuestions : 
                   currentQ.type === 'matching' ? t.matching : t.fillBlank}
                </Badge>
              </motion.div>

              {/* Model Data Figure */}
              {currentQ.image && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  className="mb-6 overflow-x-auto"
                >
                  <img
                    src={currentQ.image}
                    alt={language === 'ar' ? 'بيانات الموديل' : 'Model data'}
                    className="w-full min-w-[560px] md:min-w-0 h-auto rounded-2xl border-2 border-stone-300/60 shadow-md bg-white"
                  />
                </motion.div>
              )}

              {/* Question */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mb-6"
              >
                <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-stone-800 text-center leading-relaxed px-2">
                  {currentQ.question}
                </h2>
              </motion.div>

              {/* Fill in the Blank */}
              {currentQ.type === 'fill-blank' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0, x: shakeFillBlank ? [0, -10, 10, -10, 10, 0] : 0 }}
                  transition={{ delay: 0.2, x: { duration: 0.4 } }}
                  className="mb-6"
                >
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 mb-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-center gap-2 text-lg md:text-xl font-bold">
                      {currentQ.question.split('________').map((part, idx, arr) => (
                        <span key={idx} className="text-stone-800">
                          {part}
                          {idx < arr.length - 1 && (
                            <motion.span 
                              initial={{ scale: 1 }}
                              animate={{ 
                                scale: showAnswer ? [1, 1.1, 1] : 1,
                              }}
                              className={`inline-flex items-center justify-center mx-2 px-5 py-2 rounded-xl min-w-[140px] shadow-sm ${
                                showAnswer 
                                  ? isCorrect 
                                    ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-2 border-green-400'
                                    : 'bg-gradient-to-r from-red-100 to-rose-100 text-red-700 border-2 border-red-400'
                                  : 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border-2 border-amber-300'
                              }`}
                            >
                              {showAnswer 
                                ? currentQ.options[currentQ.correctAnswer]
                                : fillBlankAnswers[questionKey] || '______'
                              }
                            </motion.span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {!showAnswer && (
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          type="text"
                          value={fillBlankAnswers[questionKey] || ''}
                          onChange={(e) => setFillBlankAnswers(prev => ({ ...prev, [questionKey]: e.target.value }))}
                          placeholder={language === 'ar' ? 'اكتب إجابتك هنا...' : 'Type your answer...'}
                          className="w-full px-5 py-4 text-lg rounded-xl border-2 border-amber-300 bg-white/80 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-center font-medium"
                          dir="auto"
                        />
                        <Pencil className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Button
                          onClick={() => setShowHint(!showHint)}
                          variant="outline"
                          className="gap-2"
                          style={{ borderColor: colors.gold, color: colors.gold }}
                        >
                          <Lightbulb className="w-4 h-4" />
                          {language === 'ar' ? 'تلميح' : 'Hint'}
                        </Button>
                        
                        <Button
                          onClick={handleFillBlankSubmit}
                          disabled={!fillBlankAnswers[questionKey]?.trim()}
                          className="px-6 text-white font-semibold"
                          style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
                        >
                          {language === 'ar' ? 'تأكيد' : 'Submit'}
                        </Button>
                      </div>
                      
                      {showHint && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="p-3 rounded-xl bg-amber-100/50 border border-amber-200"
                        >
                          <p className="text-sm text-amber-700">
                            💡 {language === 'ar' ? 'الإجابة الصحيحة تبدأ بـ:' : 'Correct answer starts with:'} "{currentQ.options[currentQ.correctAnswer].substring(0, 2)}..."
                          </p>
                        </motion.div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Matching Question */}
              {currentQ.type === 'matching' && currentQ.matchingItems && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6"
                >
                  {/* Terms Section */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 px-1">
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="text-xs font-semibold text-amber-600 uppercase tracking-wide">
                        {language === 'ar' ? 'المصطلحات' : 'Terms'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {currentQ.matchingItems.left.map((leftItem, idx) => {
                        const selections = matchingSelections[questionKey] || []
                        const selectedRightIndex = selections[idx]
                        const matchedDefinition = selectedRightIndex !== undefined ? currentQ.matchingItems!.right[selectedRightIndex] : null
                        const isCorrectMatch = showAnswer && selectedRightIndex === currentQ.matchingItems!.correctMatches[idx]
                        const isWrongMatch = showAnswer && selectedRightIndex !== undefined && !isCorrectMatch
                        const isSelected = selectedMatchTerm === idx
                        const hasMatch = selectedRightIndex !== undefined
                        
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={() => !showAnswer && handleMatchTermClick(idx)}
                            className={`relative rounded-xl border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
                              showAnswer && isCorrectMatch 
                                ? 'border-green-400 bg-green-50' 
                                : showAnswer && isWrongMatch 
                                  ? 'border-red-400 bg-red-50' 
                                  : isSelected
                                    ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-200'
                                    : hasMatch
                                      ? 'border-amber-300 bg-amber-50/50'
                                      : 'border-stone-200 bg-white hover:border-amber-300'
                            }`}
                          >
                            <div className="p-3 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span 
                                  className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold ${
                                    showAnswer && isCorrectMatch 
                                      ? 'bg-green-500 text-white' 
                                      : showAnswer && isWrongMatch 
                                        ? 'bg-red-500 text-white' 
                                        : hasMatch 
                                          ? 'bg-amber-500 text-white' 
                                          : 'bg-stone-100 text-stone-600'
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                                <span className="font-medium text-stone-800">{leftItem}</span>
                              </div>
                              {hasMatch && !showAnswer && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                >
                                  <Link2 className="w-5 h-5 text-amber-500" />
                                </motion.div>
                              )}
                            </div>
                            
                            {matchedDefinition && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                className={`border-t-2 ${
                                  showAnswer && isCorrectMatch 
                                    ? 'border-green-200 bg-green-100/50' 
                                    : showAnswer && isWrongMatch 
                                      ? 'border-red-200 bg-red-100/50' 
                                      : 'border-amber-200 bg-amber-100/50'
                                }`}
                              >
                                <div className="flex items-center gap-2 p-3 text-sm">
                                  <span className={`font-bold ${
                                    showAnswer && isCorrectMatch 
                                      ? 'text-green-500' 
                                      : showAnswer && isWrongMatch 
                                        ? 'text-red-500' 
                                        : 'text-amber-500'
                                  }`}>→</span>
                                  <span className={`font-medium ${
                                    showAnswer && isCorrectMatch 
                                      ? 'text-green-700' 
                                      : showAnswer && isWrongMatch 
                                        ? 'text-red-700' 
                                        : 'text-amber-700'
                                  }`}>
                                    {String.fromCharCode(65 + selectedRightIndex)}. {matchedDefinition}
                                  </span>
                                </div>
                              </motion.div>
                            )}
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Definitions Section */}
                  {!showAnswer && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 px-1">
                        <div className="w-2 h-2 rounded-full bg-purple-500" />
                        <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
                          {language === 'ar' ? 'التعريفات' : 'Definitions'}
                        </span>
                        <span className="text-xs text-stone-400">
                          {language === 'ar' ? '(انقر على المستخدم للتغيير)' : '(tap used to change)'}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {(shuffledRightIndices.length > 0 ? shuffledRightIndices : currentQ.matchingItems.right.map((_, i) => i)).map((originalRightIndex, displayRightIndex) => {
                          const rightItem = currentQ.matchingItems!.right[originalRightIndex]
                          const selections = matchingSelections[questionKey] || []
                          const isUsed = selections.includes(originalRightIndex)
                          const canSelect = selectedMatchTerm !== null && !isUsed
                          
                          return (
                            <motion.button
                              key={originalRightIndex}
                              onClick={() => handleDefinitionClick(originalRightIndex)}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: displayRightIndex * 0.1 }}
                              whileHover={canSelect ? { scale: 1.02, x: 5 } : isUsed ? { scale: 1.01 } : {}}
                              whileTap={{ scale: 0.98 }}
                              className={`w-full p-3 rounded-xl border-2 text-left transition-all duration-300 ${
                                isUsed 
                                  ? 'border-amber-300 bg-amber-50 text-stone-600 cursor-pointer hover:bg-amber-100' 
                                  : canSelect
                                    ? 'border-purple-300 bg-purple-50 hover:bg-purple-100 cursor-pointer ring-2 ring-purple-200'
                                    : 'border-stone-200 bg-white hover:border-purple-200 hover:bg-purple-50/50 cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span 
                                  className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold ${
                                    isUsed 
                                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white' 
                                      : canSelect
                                        ? 'bg-gradient-to-br from-purple-400 to-pink-500 text-white'
                                        : 'bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600'
                                  }`}
                                >
                                  {String.fromCharCode(65 + originalRightIndex)}
                                </span>
                                <span className="font-medium text-stone-800">{rightItem}</span>
                              </div>
                            </motion.button>
                          )
                        })}
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <Button
                          onClick={resetMatching}
                          variant="outline"
                          className="gap-2"
                          style={{ borderColor: colors.bronze, color: colors.bronze }}
                        >
                          <RefreshCw className="w-4 h-4" />
                          {language === 'ar' ? 'إعادة تعيين' : 'Reset'}
                        </Button>
                        
                        <Button
                          onClick={handleMatchingSubmit}
                          disabled={(matchingSelections[questionKey] || []).filter(s => s !== undefined).length !== currentQ.matchingItems!.left.length}
                          className="px-6 text-white font-semibold"
                          style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
                        >
                          {language === 'ar' ? 'تأكيد' : 'Submit'}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Show correct matches after answer */}
                  {showAnswer && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-4 rounded-xl bg-gradient-to-br from-stone-100 to-stone-200/50 border border-stone-300"
                    >
                      <p className="text-sm font-semibold text-stone-700 mb-2">
                        {language === 'ar' ? '✓ الإجابات الصحيحة:' : '✓ Correct Answers:'}
                      </p>
                      <div className="space-y-2">
                        {currentQ.matchingItems.left.map((leftItem, idx) => (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center gap-3 p-2 rounded-lg bg-white/50"
                          >
                            <span className="font-bold text-stone-700">{idx + 1}. {leftItem}</span>
                            <ArrowRight className="w-4 h-4 text-green-500" />
                            <span className="text-green-700 font-medium">
                              {currentQ.matchingItems!.right[currentQ.matchingItems!.correctMatches[idx]]}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Regular Answer Options */}
              {currentQ.type !== 'fill-blank' && currentQ.type !== 'matching' && (
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => {
                    const isCorrectAnswer = index === currentQ.correctAnswer
                    const isSelectedWrong = index === selectedAnswer && index !== currentQ.correctAnswer
                    
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Button
                          onClick={() => handleAnswerSelect(index)}
                          disabled={showAnswer}
                          className={`w-full p-4 h-auto text-left justify-start font-medium rounded-2xl transition-all duration-300 border-2 disabled:opacity-100 overflow-hidden ${
                            showAnswer
                              ? isCorrectAnswer
                                ? 'bg-green-500 text-white border-green-600 hover:bg-green-500'
                                : isSelectedWrong
                                  ? 'bg-red-500 text-white border-red-600 hover:bg-red-500'
                                  : 'bg-stone-100 text-stone-400 border-stone-200 hover:bg-stone-100'
                              : selectedAnswer === index
                                ? 'text-white border-transparent bg-gradient-to-r from-orange-500 to-amber-400'
                                : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <span className="flex items-center gap-3 w-full min-w-0">
                            <span 
                              className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 transition-all duration-300 ${
                                showAnswer && isCorrectAnswer
                                  ? 'bg-white/30 text-white'
                                  : showAnswer && isSelectedWrong
                                    ? 'bg-white/30 text-white'
                                    : showAnswer
                                      ? 'bg-stone-200 text-stone-400'
                                      : selectedAnswer === index
                                        ? 'bg-white/30 text-white'
                                        : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {String.fromCharCode(65 + index)}
                            </span>
                            <span className="text-base flex-1 break-words text-wrap">
                              {option}
                            </span>
                            {showAnswer && isCorrectAnswer && (
                              <CheckCircle2 className="w-5 h-5 ml-2 shrink-0 text-white" />
                            )}
                            {showAnswer && isSelectedWrong && (
                              <XCircle className="w-5 h-5 ml-2 shrink-0 text-white" />
                            )}
                          </span>
                        </Button>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {/* Explanation */}
              <AnimatePresence>
                {showAnswer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 overflow-hidden"
                  >
                    <div 
                      className={`p-4 rounded-2xl border-2 ${
                        isCorrect 
                          ? 'bg-emerald-50 border-emerald-200' 
                          : 'bg-rose-50 border-rose-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600" />
                        )}
                        <span className={`font-bold ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {isCorrect ? t.correct : t.wrong}
                        </span>
                      </div>
                      <p className="text-stone-700">
                        <strong>{t.explanation}:</strong> {currentQ.explanation}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              {showAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-between mt-6 gap-4"
                >
                  <Button
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                    variant="outline"
                    className="flex-1 h-12 font-semibold rounded-xl bg-white/60 border-2 hover:bg-white/80"
                    style={{ borderColor: colors.accent, color: colors.accent }}
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    {t.previous}
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="flex-1 h-12 text-white font-semibold rounded-xl"
                    style={{ background: `linear-gradient(135deg, ${colors.accent}, ${colors.gold})` }}
                  >
                    {t.next}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>

      {/* Footer - Quiz Screen */}
      <motion.footer
        className="p-4 text-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-sm border border-stone-300/30">
          <Award className="w-4 h-4" style={{ color: colors.bronze }} />
          <span className="text-stone-600 text-sm">
            {t.prepared} <span className="font-semibold text-stone-800">Amr Rakha</span>
          </span>
        </div>
      </motion.footer>
    </div>
  )
}
