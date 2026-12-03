import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true },
  });
  app.use(vite.middlewares);

  // Gemini AI endpoint for modular architecture analysis and code generation
  app.post('/api/ai/architect', async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({ error: 'GEMINI_API_KEY is not configured on the server. Please check your AI Studio secrets.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || 'You are an elite principal software architect and master of modular programming, Domain-Driven Design (DDD), Clean Architecture, and Separation of Concerns. Provide structured, precise, and practical architectural breakdowns, module boundaries, and TypeScript/Python code skeletons.',
          temperature: 0.6,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Gemini API error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate AI architecture response' });
    }
  });

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
