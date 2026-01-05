type Props = {
    onStart: () => void
}

const StartScreen = ({ onStart }: Props) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-6">
            <h1 className="text-4xl font-bold">Frontend Quiz</h1>
            <p className="text-gray-600">
                Test your frontend knowledge in 10 questions
            </p>

            <button
                onClick={onStart}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700"
            >
                Start Quiz
            </button>
        </div>
    )
}

export default StartScreen
