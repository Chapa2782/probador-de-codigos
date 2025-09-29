import React from 'react';
import { EvaluationResult } from '../types';

interface EvaluationFeedbackProps {
  evaluation: EvaluationResult;
}

const EvaluationFeedback: React.FC<EvaluationFeedbackProps> = ({ evaluation }) => {
  const scoreColor = evaluation.score >= 8 ? 'text-emerald-400' : evaluation.score >= 5 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="mt-6 p-4 border border-gray-700 bg-gray-800/50 rounded-lg animate-fade-in">
      <h3 className="text-xl font-bold mb-3 text-white">Resultado de la Evaluación</h3>
      <div className="flex items-baseline mb-4">
        <p className={`text-4xl font-bold ${scoreColor}`}>{evaluation.score}</p>
        <p className="text-lg text-gray-400">/ 10</p>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-sky-400 mb-1">Comentarios:</h4>
          <p className="text-gray-300 whitespace-pre-wrap">{evaluation.feedback}</p>
        </div>
        <div>
          <h4 className="font-semibold text-emerald-400 mb-1">Código Sugerido:</h4>
          <pre className="bg-gray-900 p-3 rounded-md overflow-x-auto">
            <code className="text-sm text-gray-200 font-mono">
              {evaluation.correctedCode}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default EvaluationFeedback;
