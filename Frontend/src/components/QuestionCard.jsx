import "./components.css";
import { useState } from "react";

function QuestionCard({ question }) {

    const [showAnswer, setShowAnswer] = useState(false);

    return (
        <div className="question-card">

            <h3>{question.question}</h3>

            <p>
                <strong>Why is this question asked?</strong>
            </p>

            <p>{question.intention}</p>

            <button
                className="btn"
                onClick={() => setShowAnswer(!showAnswer)}
            >
                {showAnswer ? "Hide Suggested Answer" : "Show Suggested Answer"}
            </button>

            {showAnswer && (
                <div className="answer-box">

                    <h4>Suggested Answer</h4>

                    <p>{question.answer}</p>

                </div>
            )}

        </div>
    );
}

export default QuestionCard;