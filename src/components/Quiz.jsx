import { useState } from 'react';
import { questions } from '../data/questions';

function Quiz({ userName, onComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerSelect = (answerIndex) => {
    if (!showAnswer) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleNext = () => {
    if (!showAnswer && selectedAnswer !== null) {
      // First click: show the correct answer
      setShowAnswer(true);

      // Check if answer is correct and update score
      if (selectedAnswer === currentQuestion.correctAnswer) {
        setScore(score + 1);
      }
    } else if (showAnswer) {
      // Second click: move to next question or finish
      if (isLastQuestion) {
        onComplete(score + (selectedAnswer === currentQuestion.correctAnswer ? 0 : 0));
      } else {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowAnswer(false);
      }
    }
  };

  const getOptionClassName = (optionIndex) => {
    if (!showAnswer) {
      return selectedAnswer === optionIndex ? 'option selected' : 'option';
    }

    // When showing answer
    if (optionIndex === currentQuestion.correctAnswer) {
      return 'option correct';
    }
    if (optionIndex === selectedAnswer && selectedAnswer !== currentQuestion.correctAnswer) {
      return 'option incorrect';
    }
    return 'option';
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Hello, {userName}!</h2>
        <p className="question-counter">
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>
      </div>

      <div className="question-section">
        <h3 className="question">{currentQuestion.question}</h3>

        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <label key={index} className={getOptionClassName(index)}>
              <input
                type="radio"
                name="answer"
                value={index}
                checked={selectedAnswer === index}
                onChange={() => handleAnswerSelect(index)}
                disabled={showAnswer}
              />
              <span className="option-text">{option}</span>
              {showAnswer && index === currentQuestion.correctAnswer && (
                <span className="correct-indicator"> ✓ Correct Answer</span>
              )}
            </label>
          ))}
        </div>

        <button
          className="btn-primary"
          onClick={handleNext}
          disabled={selectedAnswer === null}
        >
          {!showAnswer ? 'Show Answer' : isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}

export default Quiz;
