
import { GoogleGenAI, Type } from "@google/genai";
import { ImageAnalysis } from "../types";

const BASE_DIRECTIVE = `
Restauración fotográfica profesional de alta fidelidad integral.
OBJETIVO: Generar una imagen fotorrealista, limpia y nítida.
`;

export const analyzeImage = async (base64Image: string): Promise<ImageAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        { text: "Analyze this image for restoration. 1) Analyze facial morphology. 2) Assess damage. 3) Assess environment. 4) DECIDE A STRATEGY: Should we prioritize the face, the background, or balance both? Should we 'mask' the face to protect identity strictly while fixing the surroundings? Respond in JSON." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          morphology: {
            type: Type.OBJECT,
            properties: {
              faceShape: { type: Type.STRING },
              eyeCharacteristics: { type: Type.STRING },
              noseStructure: { type: Type.STRING },
              mouthShape: { type: Type.STRING },
              skinTexture: { type: Type.STRING },
            },
            required: ["faceShape", "eyeCharacteristics", "noseStructure", "mouthShape", "skinTexture"]
          },
          damageAssessment: {
            type: Type.OBJECT,
            properties: {
              cracks: { type: Type.BOOLEAN },
              scratches: { type: Type.BOOLEAN },
              noise: { type: Type.BOOLEAN },
              blur: { type: Type.BOOLEAN },
              details: { type: Type.STRING },
            },
            required: ["cracks", "scratches", "noise", "blur", "details"]
          },
          environmentalAssessment: {
            type: Type.OBJECT,
            properties: {
              backgroundCondition: { type: Type.STRING },
              lightingCoherence: { type: Type.STRING },
              nonFacialElements: { type: Type.STRING },
            },
            required: ["backgroundCondition", "lightingCoherence", "nonFacialElements"]
          },
          strategy: {
            type: Type.OBJECT,
            properties: {
              focusMode: { type: Type.STRING, enum: ["FACE_PRIORITY", "BACKGROUND_PRIORITY", "BALANCED"] },
              applyMasking: { type: Type.BOOLEAN },
              actionPlan: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["focusMode", "applyMasking", "actionPlan"]
          }
        },
        required: ["morphology", "damageAssessment", "environmentalAssessment", "strategy"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const restoreImage = async (base64Image: string, analysis: ImageAnalysis): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Construct dynamic prompt based on strategy
  let strategyDirectives = "";
  
  if (analysis.strategy.focusMode === 'FACE_PRIORITY') {
    strategyDirectives += "PRIORIDAD ABSOLUTA: ROSTRO. Dedica el 80% del procesamiento a recuperar detalles faciales perdidos (ojos, piel) con precisión micro-quirúrgica.\n";
  } else if (analysis.strategy.focusMode === 'BACKGROUND_PRIORITY') {
    strategyDirectives += "PRIORIDAD ABSOLUTA: ENTORNO. El rostro está aceptable. Dedica el procesamiento a reconstruir el fondo dañado, ropa y objetos sin alterar la cara.\n";
  } else {
    strategyDirectives += "PRIORIDAD: EQUILIBRIO. Restaura rostro y fondo simultáneamente manteniendo una coherencia de iluminación perfecta.\n";
  }

  if (analysis.strategy.applyMasking) {
    strategyDirectives += "TÉCNICA DE MÁSCARA ACTIVADA: 'Congela' la identidad del sujeto. No permitas ningún cambio morfológico en la estructura ósea o expresión. Aplica limpieza solo superficial en la zona facial, pero reconstrucción profunda en el resto.\n";
  }

  const detailedContext = `
  DATOS TÉCNICOS:
  - Morfología a Preservar: ${analysis.morphology.faceShape}, Ojos: ${analysis.morphology.eyeCharacteristics}.
  - Diagnóstico de Daño: ${analysis.damageAssessment.details}.
  - Diagnóstico Ambiental: ${analysis.environmentalAssessment.backgroundCondition}.
  
  PLAN DE ACCIÓN EJECUTIVO:
  ${analysis.strategy.actionPlan.map((action, i) => `${i + 1}. ${action}`).join('\n')}
  `;

  const prompt = `
  ${BASE_DIRECTIVE}
  ${strategyDirectives}
  
  ${detailedContext}
  
  INSTRUCCIÓN FINAL: Genera la imagen restaurada siguiendo estrictamente el plan de acción y respetando la técnica de máscara si fue solicitada.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: 'image/jpeg',
          },
        },
        { text: prompt }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data returned from restoration model.");
};
