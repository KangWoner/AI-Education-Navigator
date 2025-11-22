import { GoogleGenAI } from "@google/genai";
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt();

const generationSteps = [
  { title: '주요 개념 정의', prompt: "주요 개념에 대해 명확하고 간결하게 정의해줘." },
  { title: '핵심 중요성 분석', prompt: "이것이 왜 중요한지 핵심적인 이유를 분석해줘." },
  { title: '미래 영향 예측', prompt: "미래 사회와 교육에 미칠 영향을 예측해줘." },
  { title: '교육적 시사점', prompt: "학생들이 알아야 할 교육적 시사점과 학습 방향을 제시해줘." },
];

export const generateEducationalContent = async (
  topic: string,
  onProgress: (progress: number, content: string) => void
): Promise<void> => {
  const API_KEY = process.env.API_KEY;

  if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set. Please check your configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    let accumulatedMarkdown = '';
    for (let i = 0; i < generationSteps.length; i++) {
      const step = generationSteps[i];
      const prompt = `'${topic}' 주제에 대해, '${step.prompt}' 인공지능 시대의 교육적 관점에서 고등학생이 이해하기 쉽게 마크다운 형식으로 설명해줘. 한국어로 답변해줘.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: "You are an expert AI educator who explains complex topics clearly and concisely for students using markdown for formatting.",
        }
      });

      const markdownChunk = `## ${step.title}\n\n${response.text}\n\n---\n\n`;
      accumulatedMarkdown += markdownChunk;
      
      const renderedHtml = md.render(accumulatedMarkdown);
      
      const progress = ((i + 1) / generationSteps.length) * 100;
      onProgress(progress, renderedHtml);
    }
  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    // Re-throw to let the caller handle the error display
    throw error;
  }
};
