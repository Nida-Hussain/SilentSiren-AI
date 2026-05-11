import { GoogleGenerativeAI, Part } from '@google/generative-ai';
import { env } from '../config/env';
import logger from '../config/logger';
import { EmergencyStatus } from '@silentsiren/shared';

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export class GeminiService {
  private model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  async analyzeAudio(audioBuffer: Buffer, mimeType: string): Promise<EmergencyStatus> {
    try {
      const audioPart: Part = {
        inlineData: {
          data: audioBuffer.toString('base64'),
          mimeType,
        },
      };

      const prompt = `
        Analyze this audio clip for emergency distress signals. 
        Focus on: screams, panic, impact sounds, physical struggle, and urgent pleas for help (e.g., "Help me", "Call the police").
        
        Ignore: TV background noise, music, calm casual conversation, or laughter.
        
        Return a valid JSON object ONLY with this structure:
        {
          "confidence": number (0 to 1),
          "threatLevel": "LOW" | "MEDIUM" | "HIGH",
          "reasoning": "brief explanation of what was detected",
          "dispatchRecommended": boolean
        }
      `;

      const result = await this.model.generateContent([prompt, audioPart]);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response (handling potential markdown wrapping)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Failed to parse AI response as JSON');
      }

      const analysis = JSON.parse(jsonMatch[0]) as EmergencyStatus;
      
      logger.info('Gemini Analysis Complete', { analysis });
      return analysis;
    } catch (error) {
      logger.error('Gemini Analysis Error:', error);
      return {
        confidence: 0,
        threatLevel: 'LOW',
        reasoning: 'Error during AI analysis. Defaulting to safe state.',
        dispatchRecommended: false,
      };
    }
  }
}

export const geminiService = new GeminiService();
