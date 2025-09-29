import { GoogleGenAI, Type } from "@google/genai";
import { Question, EvaluationResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function evaluateArduinoCode(question: Question, userCode: string): Promise<EvaluationResult> {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Eres un instructor experto en programación de Arduino y evaluador de código.
    Estás evaluando la respuesta de un estudiante a un desafío de programación específico. Tus comentarios deben ser alentadores y educativos, adecuados para un principiante.

    El desafío es:
    Título: "${question.title}"
    Descripción: "${question.description}"

    El código del estudiante es:
    \`\`\`cpp
    ${userCode}
    \`\`\`

    Evalúa el código del estudiante basándote en los siguientes criterios:
    1. Correctitud: ¿El código resuelve el desafío correctamente?
    2. Sintaxis: ¿Hay errores de sintaxis?
    3. Buenas Prácticas: ¿El código sigue las convenciones comunes de programación de Arduino (p. ej., usar constantes para los números de pin, indentación adecuada)?
    4. Lógica: ¿La lógica es sólida y eficiente para el nivel de un principiante?

    Proporciona tu evaluación en formato JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: {
              type: Type.BOOLEAN,
              description: "Si el código resuelve correctamente el desafío."
            },
            score: {
              type: Type.INTEGER,
              description: "Una puntuación de 0 a 10 basada en la evaluación."
            },
            feedback: {
              type: Type.STRING,
              description: "Feedback detallado y constructivo para el estudiante, explicando qué está bien y qué está mal. Usa markdown para el formato."
            },
            correctedCode: {
              type: Type.STRING,
              description: "Una versión corregida o mejorada del código del estudiante."
            }
          },
          required: ["isCorrect", "score", "feedback", "correctedCode"]
        }
      }
    });

    const jsonString = response.text;
    const result: EvaluationResult = JSON.parse(jsonString);
    return result;

  } catch (error) {
    console.error("Error evaluating code with Gemini API:", error);
    return {
      isCorrect: false,
      score: 0,
      feedback: "Lo siento, ocurrió un error al evaluar el código. Por favor, revisa tu clave de API y tu conexión de red, y luego inténtalo de nuevo.",
      correctedCode: "// Ocurrió un error durante la evaluación."
    };
  }
}
