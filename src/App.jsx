import { useState } from 'react';
import UserInfo from './components/UserInfo';
import Quiz from './components/Quiz';
import Results from './components/Results';
import './App.css';

function App() {
  const [stage, setStage] = useState('userInfo'); // 'userInfo', 'quiz', 'results'
  const [userInfo, setUserInfo] = useState(null);
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = (info) => {
    setUserInfo(info);
    setStage('quiz');
  };

  const handleComplete = (score) => {
    setFinalScore(score);
    setStage('results');
  };

  const handleRestart = () => {
    setStage('userInfo');
    setUserInfo(null);
    setFinalScore(0);
  };

  return (
    <div className="app">
      {stage === 'userInfo' && <UserInfo onStart={handleStart} />}
      {stage === 'quiz' && (
        <Quiz userName={userInfo.name} onComplete={handleComplete} />
      )}
      {stage === 'results' && (
        <Results
          userName={userInfo.name}
          score={finalScore}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
