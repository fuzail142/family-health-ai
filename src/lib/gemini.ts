import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
export const geminiVisionModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export async function analyzeReport(fileData: string, fileType: string, reportType: string) {
  const prompt = `You are an expert medical analyst AI. Analyze this medical report and provide:

1. **Summary**: A clear, concise summary of the report findings
2. **Key Values**: List all important medical values/metrics found
3. **Normal vs Abnormal**: Identify which values are normal and which are abnormal
4. **Flags**: List any concerning findings that need attention (as a JSON array of strings)
5. **Recommendations**: Provide health recommendations based on the findings
6. **Follow-up**: Suggest any follow-up tests or actions needed

Report Type: ${reportType}

Please format your response in clear markdown with headers. Be thorough but easy to understand for a non-medical person.
For the flags section, also provide a JSON array at the end like: FLAGS_JSON: ["flag1", "flag2"]`;

  try {
    const imagePart = {
      inlineData: {
        data: fileData.split(',')[1] || fileData,
        mimeType: fileType,
      },
    };

    const result = await geminiVisionModel.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();

    let flags: string[] = [];
    const flagsMatch = text.match(/FLAGS_JSON:\s*([\[\][\s\S]*?])/);
    if (flagsMatch) {
      try {
        flags = JSON.parse(flagsMatch[1]);
      } catch (e) {
        flags = [];
      }
    }

    const cleanedText = text.replace(/FLAGS_JSON:\s*\[[\s\S]*?\]/, '').trim();

    return { analysis: cleanedText, flags };
  } catch (error) {
    console.error('Gemini analysis error:', error);
    throw error;
  }
}

export async function chatWithAI(message: string, context: string) {
  const prompt = `You are FamilyHealth AI, a knowledgeable and caring health assistant. You help families understand their health data, medical reports, and general health questions.

Context about this family's health data:
${context}

Important guidelines:
- Be empathetic and caring in your responses
- Provide evidence-based health information
- Always recommend consulting a doctor for serious concerns
- Use simple, easy-to-understand language
- Format responses with markdown for clarity
- Be specific with recommendations when possible

User question: ${message}`;

  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

export async function generateInsights(familyData: any) {
  const prompt = `You are a preventive health AI analyst. Based on the following family health data, generate personalized health insights and recommendations.

Family Data:
${JSON.stringify(familyData, null, 2)}

Generate insights in this exact JSON format:
{
  "insights": [
    {
      "memberName": "name",
      "category": "category",
      "severity": "low|medium|high",
      "title": "short title",
      "description": "detailed description",
      "recommendation": "actionable recommendation"
    }
  ]
}

Consider:
- Vital trends (improving/worsening)
- Age-appropriate health screenings
- Medication interactions
- Lifestyle recommendations
- Preventive care suggestions

Return ONLY valid JSON, no additional text.`;

  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { insights: [] };
  } catch (e) {
    return { insights: [] };
  }
}