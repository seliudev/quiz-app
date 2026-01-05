export type QuizQuestion = {
    id: number
    question: string
    options: string[]
    correctAnswer: number // index of the correct option
}

export const quizData: QuizQuestion[] = [
    {
        id: 1,
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Mark Language",
        ],
        correctAnswer: 1,
    },
    {
        id: 2,
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        correctAnswer: 1,
    },
    {
        id: 3,
        question: "Which JavaScript method is used to select an element by ID?",
        options: [
            "querySelectorAll()",
            "getElementsByClassName()",
            "getElementById()",
            "getElement()",
        ],
        correctAnswer: 2,
    },
    {
        id: 4,
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        correctAnswer: 3,
    },
    {
        id: 5,
        question: "What does JSON stand for?",
        options: [
            "Java Source Object Notation",
            "JavaScript Object Notation",
            "Java Serialized Object Notation",
            "Java Syntax Oriented Notation",
        ],
        correctAnswer: 1,
    },
    {
        id: 6,
        question: "Which React hook is used to manage component state?",
        options: ["useEffect", "useContext", "useState", "useReducer"],
        correctAnswer: 2,
    },
    {
        id: 7,
        question: "What is the default port for a Vite dev server?",
        options: ["3000", "5173", "8080", "4200"],
        correctAnswer: 1,
    },
    {
        id: 8,
        question: "What does TypeScript add to JavaScript?",
        options: [
            "Runtime type checking",
            "Static typing",
            "Faster execution",
            "Automatic memory management",
        ],
        correctAnswer: 1,
    },
    {
        id: 9,
        question: "Which Tailwind class adds padding on all sides?",
        options: ["m-4", "pt-4", "px-4", "p-4"],
        correctAnswer: 3,
    },
    {
        id: 10,
        question: "In React, what must a component always return?",
        options: ["HTML", "CSS", "JSX", "JSON"],
        correctAnswer: 2,
    },
]
