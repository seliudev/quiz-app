import type {AnswerResult} from "../App"
import { quizData } from "./quizData"

type Props = {
    score: number
    total: number
    results: AnswerResult[]
}

const ResultsScreen = ({ score, total, results }: Props) => {
    return (
        <div className="min-h-screen p-6">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold mb-4">Results</h1>
                <p className="text-lg mb-6">
                    Final Score: <strong>{score}</strong> / {total}
                </p>

                <div className="space-y-4">
                    {results.map((result, index) => {
                        const question = quizData[index]

                        return (
                            <div
                                key={result.questionId}
                                className="p-4 border rounded-lg"
                            >
                                <p className="font-semibold">{question.question}</p>
                                <p>
                                    Your Answer:{" "}
                                    {result.selected !== null
                                        ? question.options[result.selected]
                                        : "No answer"}
                                </p>
                                <p className="text-green-600">
                                    Correct Answer: {question.options[result.correct]}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ResultsScreen
