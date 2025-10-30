# VibeCoding Quiz App

A simple, interactive quiz application built with React and Vite.

## Features

- User registration with name and phone number
- 5 quiz questions with single-choice answers
- Instant feedback showing correct answers
- Score tracking and final results
- Responsive design with beautiful UI
- Easy to add more questions

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## How It Works

1. **User Info Page**: Enter your name and phone number to start the quiz
2. **Quiz Flow**:
   - Select an answer using radio buttons
   - Click "Show Answer" to see if you're correct
   - Click "Next Question" to proceed
   - After the last question, click "Finish Quiz"
3. **Results Page**: View your score, percentage, and performance message

## Adding More Questions

To add more questions, edit the `src/data/questions.js` file:

```javascript
{
  id: 6,
  question: "Your question here?",
  options: [
    "Option 1",
    "Option 2",
    "Option 3",
    "Option 4"
  ],
  correctAnswer: 0 // Index of the correct option (0-3)
}
```

## Project Structure

```
vibecoding-quiz-app/
├── src/
│   ├── components/
│   │   ├── UserInfo.jsx      # User registration form
│   │   ├── Quiz.jsx           # Main quiz component
│   │   └── Results.jsx        # Results and thank you page
│   ├── data/
│   │   └── questions.js       # Quiz questions array
│   ├── App.jsx                # Main app component
│   ├── App.css                # Styling
│   └── main.jsx               # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- React 18
- Vite
- CSS3

## License

MIT
