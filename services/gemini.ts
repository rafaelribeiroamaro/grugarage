
import { GoogleGenAI, Type } from "@google/genai";
import { ServiceRequest, AIDiagnosisResult } from "../types";

export const getAIDiagnosis = async (data: ServiceRequest): Promise<AIDiagnosisResult | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise o seguinte problema mecânico para um ${data.vehicleBrand} ${data.vehicleModel} (${data.vehicleYear}): "${data.problemDescription}". A oficina Gru Garage foca em motores e suspensão.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            possibleCauses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de possíveis causas para o problema relatado."
            },
            severity: {
              type: Type.STRING,
              description: "Gravidade do problema: Baixa, Média ou Alta."
            },
            estimatedComplexity: {
              type: Type.STRING,
              description: "Complexidade estimada do reparo."
            },
            advice: {
              type: Type.STRING,
              description: "Um conselho amigável e profissional para o cliente."
            }
          },
          required: ["possibleCauses", "severity", "estimatedComplexity", "advice"]
        },
        systemInstruction: "Você é um mestre mecânico da Gru Garage. Seja técnico mas acessível. Foco em motor e suspensão."
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as AIDiagnosisResult;
    }
    return null;
  } catch (error) {
    console.error("Erro ao obter diagnóstico IA:", error);
    return null;
  }
};
