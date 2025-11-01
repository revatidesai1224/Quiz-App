import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Result.css';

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

  const Result = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    const quizCompleted = localStorage.getItem('quizCompleted');
    const savedScore = localStorage.getItem('score');
    const storedAnswers = localStorage.getItem('selectedOptions');

    if (quizCompleted !== 'true') {
      navigate('/access-denied');
    } else {
      setScore(parseInt(savedScore) || 0);
      setSelectedOptions(JSON.parse(storedAnswers) || {});
    }
  }, [navigate]);

  const getPerformanceMessage = () => {
    const percent = (score / questions.length) * 100;
    if (percent === 100) return "🎉 Excellent! Perfect Score!";
    else if (percent >= 60) return "👍 Good Job!";
    else return "😕 Try Again!";
  };

  const handleRetake = () => {
    localStorage.removeItem('rulesAccepted');
    localStorage.removeItem('quizCompleted');
    localStorage.removeItem('score');
    localStorage.removeItem('selectedOptions');
    navigate('/quiz');
  };

  return (
    <div className="result-container">
      <h2>Quiz Result</h2>
      <p><strong>Score:</strong> {score} / {questions.length}</p>
      <p><strong>Percentage:</strong> {Math.round((score / questions.length) * 100)}%</p>
      <p className="performance-message">{getPerformanceMessage()}</p>

      <div className="result-buttons">
        <button onClick={handleRetake}>Retake Quiz</button>
        <button onClick={() => navigate('/')}>Go to Home</button>
      </div>

      <hr />

      <div className="answers-review">
        <h3>Review: Wrong Answers Only</h3>
        {questions.map((q, index) => {
          const userAnswer = selectedOptions[index];
          const isCorrect = userAnswer === q.answer;
          if (isCorrect) return null;

          return (
            <div key={index} className="review-item incorrect">
              <p><strong>Q{index + 1}:</strong> {q.question}</p>
              <p>
                Your Answer: <span>{userAnswer || 'Not Answered'}</span> ❌
              </p>
              <p>Correct Answer: <strong>{q.answer}</strong></p>
              <hr />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Result;
