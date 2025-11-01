import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Quiz.css';

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Text Markup Language",
      "Hyper Text Markdown Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-color", "color", "foreground-color"],
    answer: "color"
  },
  {
    question: "Which HTML tag is used to include JavaScript code?",
    options: ["<script>", "<javascript>", "<js>", "<code>"],
    answer: "<script>"
  },
  {
    question: "What is the correct syntax to link an external CSS file?",
    options: [
      "<style src='styles.css'>",
      "<css link='styles.css'>",
      "<link rel='stylesheet' href='styles.css'>",
      "<stylesheet>styles.css</stylesheet>"
    ],
    answer: "<link rel='stylesheet' href='styles.css'>"
  },
  {
    question: "Which JavaScript method is used to select an element by ID?",
    options: [
      "getElementByName()",
      "getElementsByClassName()",
      "querySelectorAll()",
      "getElementById()"
    ],
    answer: "getElementById()"
  },
  {
    question: "What does the 'flex' property in CSS do?",
    options: [
      "Adds gradient to text",
      "Aligns content in a grid",
      "Creates a flexible layout structure",
      "Hides content"
    ],
    answer: "Creates a flexible layout structure"
  },
  {
    question: "Which HTTP method is used to submit form data?",
    options: ["GET", "POST", "PUT", "FETCH"],
    answer: "POST"
  },
  {
    question: "Which tag is used for creating a hyperlink in HTML?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["Boolean", "Number", "Float", "String"],
    answer: "Float"
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Document Order Module",
      "Dynamic Output Management"
    ],
    answer: "Document Object Model"
  }
];


const Quiz = () => {
  const navigate = useNavigate();
  const totalQuestions = questions.length;

  const [rulesChecked, setRulesChecked] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);

  // Timer logic
  useEffect(() => {
    if (!quizStarted || quizCompleted) return;

    if (timeLeft === 0) {
      handleNext(); // auto-next
      return;
    }

    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, quizCompleted]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(60);
    localStorage.setItem('rulesAccepted', 'true');
  };

  const handleOptionSelect = (option) => {
    if (quizCompleted) return;

    setSelectedOptions((prev) => ({
      ...prev,
      [currentQ]: option
    }));

    if (option === questions[currentQ].answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < totalQuestions - 1) {
      setCurrentQ(currentQ + 1);
      setTimeLeft(60);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setTimeLeft(60);
    }
  };

  const finishQuiz = () => {
    setQuizCompleted(true);
    localStorage.setItem('quizCompleted', 'true');
    localStorage.setItem('score', score.toString());
    localStorage.setItem('selectedOptions', JSON.stringify(selectedOptions));
    navigate('/result');
  };

  // RULES SCREEN
  if (!quizStarted) {
    return (
      <div className="quiz-rules">
        <h2>Quiz Rules</h2>
        <ul>
          <li>✅ Each question has only one correct answer.</li>
          <li>⏳ You have 60 seconds to answer each question.</li>
          <li>➡️ You can navigate using Next/Previous buttons.</li>
          <li>🔒 Once submitted, the quiz will be locked.</li>
        </ul>
        <label className="rule-checkbox">
          <input
            type="checkbox"
            checked={rulesChecked}
            onChange={(e) => setRulesChecked(e.target.checked)}
          />
          I have read and agree to the rules.
        </label>
        <br />
        <button
          className="start-btn"
          onClick={handleStartQuiz}
          disabled={!rulesChecked}
        >
          Start Quiz
        </button>
      </div>
    );
  }

  // QUIZ SCREEN
  return (
    <div className="quiz-container">
      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${((currentQ + 1) / totalQuestions) * 100}%` }}
        ></div>
      </div>

      {/* Timer */}
      <div className="timer">⏰ Time Left: {timeLeft}s</div>

      <h2>Question {currentQ + 1} of {totalQuestions}</h2>
      <p>{questions[currentQ].question}</p>

      <div className="options">
        {questions[currentQ].options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionSelect(opt)}
            className={`option-btn ${
              selectedOptions[currentQ] === opt ? 'selected' : ''
            }`}
            disabled={quizCompleted}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="nav-buttons">
        <button onClick={handlePrevious} disabled={currentQ === 0}>
          Previous
        </button>
        <button onClick={handleNext}>
          {currentQ === totalQuestions - 1 ? 'Submit' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
