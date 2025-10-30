import { questions } from '../data/questions';

function Results({ userName, score, onRestart }) {
  const percentage = Math.round((score / questions.length) * 100);

  const getPerformanceMessage = () => {
    if (percentage === 100) return "Perfect score! Outstanding!";
    if (percentage >= 80) return "Excellent work!";
    if (percentage >= 60) return "Good job!";
    if (percentage >= 40) return "Not bad, keep learning!";
    return "Keep practicing!";
  };

  return (
    <div className="results-container">
      <h1>Quiz Completed!</h1>
      <div className="results-content">
        <h2>Thank you, {userName}!</h2>
        <div className="score-display">
          <p className="score-text">Your Score:</p>
          <p className="score-number">
            {score} out of {questions.length}
          </p>
          <p className="percentage">{percentage}%</p>
        </div>
        <p className="performance-message">{getPerformanceMessage()}</p>
        <button className="btn-primary" onClick={onRestart}>
          Take Quiz Again
        </button>
      </div>
    </div>
  );
}

export default Results;
