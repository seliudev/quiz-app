import { useState } from "react"
import { quizData, type QuizQuestion } from "./components/quizData.ts"
import StartScreen from "./components/StartScreen"
import QuizScreen from "./components/QuizScreen"
import ResultsScreen from "./components/ResultsScreen"

export type AnswerResult = {
    questionId: number
    selected: number | null
    correct: number
    isCorrect: boolean
}

const App = () => {
    const [status, setStatus] = useState<"start" | "quiz" | "results">("start")
    const [currentIndex, setCurrentIndex] = useState(0)
    const [score, setScore] = useState(0)
    const [results, setResults] = useState<AnswerResult[]>([])

    const handleAnswer = (selected: number | null) => {
        const question: QuizQuestion = quizData[currentIndex]
        const isCorrect = selected === question.correctAnswer

        if (isCorrect) {
            setScore((prev) => prev + 1)
        } else if (selected === null) {
            setScore((prev) => prev - 1)
        }

        setResults((prev) => [
            ...prev,
            {
                questionId: question.id,
                selected,
                correct: question.correctAnswer,
                isCorrect,
            },
        ])

        if (currentIndex + 1 < quizData.length) {
            setCurrentIndex((prev) => prev + 1)
        } else {
            setStatus("results")
        }
    }

    return (
        <div className="bg-gray-100 min-h-screen">
            {status === "start" && <StartScreen onStart={() => setStatus("quiz")} />}

            {status === "quiz" && (
                <QuizScreen
                    question={quizData[currentIndex]}
                    questionNumber={currentIndex + 1}
                    total={quizData.length}
                    onAnswer={handleAnswer}
                />
            )}

            {status === "results" && (
                <ResultsScreen
                    score={score}
                    total={quizData.length}
                    results={results}
                />
            )}
        </div>
    )
}

export default App
