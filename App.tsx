import React, { useState, useCallback } from 'react';
import { QUIZ_QUESTIONS } from './constants';
import { UserAnswer, EvaluationResult } from './types';
import { evaluateArduinoCode } from './services/geminiService';
import ProgressBar from './components/ProgressBar';
import CodeEditor from './components/CodeEditor';
import EvaluationFeedback from './components/EvaluationFeedback';

const App: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>(() => 
    QUIZ_QUESTIONS.map(q => ({ code: q.template, evaluation: null }))
  );
  const [isLoading, setIsLoading] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex];

  const handleCodeChange = (code: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex].code = code;
    setAnswers(newAnswers);
  };

  const handleEvaluate = useCallback(async () => {
    setIsLoading(true);
    const result = await evaluateArduinoCode(currentQuestion, currentAnswer.code);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex].evaluation = result;
    setAnswers(newAnswers);
    setIsLoading(false);
  }, [currentQuestion, currentAnswer.code, answers, currentQuestionIndex]);

  const goToNextQuestion = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers(QUIZ_QUESTIONS.map(q => ({ code: q.template, evaluation: null })));
    setQuizCompleted(false);
  }

  const totalScore = answers.reduce((acc, ans) => acc + (ans.evaluation?.score || 0), 0);
  const maxScore = QUIZ_QUESTIONS.length * 10;
  const averageScore = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;


  if (quizCompleted) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl text-center bg-gray-800 p-8 rounded-xl shadow-2xl shadow-sky-500/10">
          <h1 className="text-4xl font-bold text-sky-400 mb-4">¡Cuestionario Completado!</h1>
          <p className="text-lg text-gray-300 mb-6">Has terminado el desafío de programación de Arduino.</p>
          <div className="mb-8">
            <p className="text-xl text-gray-400">Tu puntuación final es:</p>
            <p className="text-7xl font-bold text-emerald-400 my-2">{totalScore} <span className="text-3xl text-gray-500">/ {maxScore}</span></p>
            <p className="text-2xl text-yellow-400">({averageScore.toFixed(1)}%)</p>
          </div>
          <button
            onClick={restartQuiz}
            className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-300"
          >
            Intentar de Nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <main className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Evaluador de Código <span className="text-sky-400">Arduino</span></h1>
          <p className="mt-2 text-lg text-gray-400">Pon a prueba tus habilidades de Arduino con comentarios impulsados por IA.</p>
        </header>

        <div className="bg-gray-800/50 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-700">
          <ProgressBar current={currentQuestionIndex + 1} total={QUIZ_QUESTIONS.length} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Question */}
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-sky-400 mb-1">Pregunta {currentQuestion.id} de {QUIZ_QUESTIONS.length}</h2>
              <h3 className="text-xl font-semibold text-white mb-4">{currentQuestion.title}</h3>
              <p className="text-gray-300 flex-grow">{currentQuestion.description}</p>
            </div>

            {/* Right Column: Editor & Feedback */}
            <div>
              <CodeEditor
                value={currentAnswer.code}
                onChange={handleCodeChange}
                disabled={isLoading}
              />

              <div className="mt-4 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleEvaluate}
                  disabled={isLoading || !!currentAnswer.evaluation}
                  className="w-full sm:w-auto flex-grow bg-sky-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Evaluando...
                    </div>
                  ) : 'Evaluar Código'}
                </button>

                {currentAnswer.evaluation && (
                   <button
                   onClick={goToNextQuestion}
                   className="w-full sm:w-auto bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-emerald-500 transition-colors"
                 >
                   {currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? 'Ver Resultados' : 'Siguiente Pregunta'}
                 </button>
                )}
              </div>
              
              {currentAnswer.evaluation && (
                <EvaluationFeedback evaluation={currentAnswer.evaluation} />
              )}
            </div>
          </div>
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          Impulsado por Google Gemini
        </footer>
      </main>
    </div>
  );
};

export default App;
