import { useEffect, useState } from "react"
import { type QuizQuestion } from "./quizData"

type Props = {
    question: QuizQuestion
    questionNumber: number
    total: number
    onAnswer: (selected: number | null) => void
}

const QuizScreen = ({ question, questionNumber, total, onAnswer }: Props) => {
    const [selected, setSelected] = useState<number | null>(null)
    const [timeLeft, setTimeLeft] = useState(60)

    const handleSelect = (index: number) => {
        if (selected !== null) return
        setSelected(index)
        setTimeout(() => onAnswer(index), 1000)
    }

    // Optional timer
    useEffect(() => {
        if (timeLeft === 0) {
            onAnswer(null)
            return
        }

        const timer = setTimeout(() => {
            setTimeLeft((prev) => prev - 1)
        }, 1000)

        return () => clearTimeout(timer)
    }, [timeLeft, onAnswer])

    // Reset state when question changes
    useEffect(() => {
        setSelected(null)
        setTimeLeft(60)
    }, [question.id])

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-xl">
                <div className="flex justify-between mb-4 text-sm text-gray-500">
          <span>
            Question {questionNumber} / {total}
          </span>
                    <span>⏱️ {timeLeft}s</span>
                </div>

                <h2 className="text-xl font-semibold mb-6">{question.question}</h2>

                <div className="space-y-3">
                    {question.options.map((option, index) => {
                        let buttonClass =
                            "w-full px-4 py-2 rounded-lg border transition"

                        if (selected !== null) {
                            if (index === question.correctAnswer) {
                                buttonClass += " bg-green-500 text-white"
                            } else if (index === selected) {
                                buttonClass += " bg-red-500 text-white"
                            } else {
                                buttonClass += " bg-gray-200"
                            }
                        } else {
                            buttonClass += " hover:bg-blue-100"
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => handleSelect(index)}
                                className={buttonClass}
                            >
                                {option}
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default QuizScreen
