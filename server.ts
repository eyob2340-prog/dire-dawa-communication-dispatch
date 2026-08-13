import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Dire Dawa Communication Duty Dispatch System' });
  });

  // AI Route to parse raw Amharic Telegram chat posts into structured Task Assignment JSON
  app.post('/api/ai/parse-telegram-post', async (req, res) => {
    try {
      const { postText } = req.body;
      if (!postText) {
        return res.status(400).json({ error: 'Post text is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `
You are an expert AI parser for the Dire Dawa Government Communication Office (የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ).
Given a raw Amharic Telegram duty assignment message, extract and return a valid JSON object matching this TypeScript interface:

{
  "title": "Short descriptive Amharic title for the event",
  "date": "YYYY-MM-DD or Amharic date string like ታህሳስ 21/2018",
  "time": "Event time, e.g., ጠዋት 2:00",
  "venue": "Venue location in Amharic",
  "sector": "one of: mayor_office, health, education, trade_industry, construction, police, youth_sport, general_admin",
  "journalists": ["List of journalist names"],
  "cameramen": ["List of cameramen names"],
  "technicians": ["List of technician names"],
  "editors": ["List of editor names"],
  "coordinators": ["List of coordinator names"],
  "driverName": "Driver name or empty string if not mentioned",
  "vehicleName": "Vehicle name/type e.g. ሚኒባስ / 06 / ፎርስ or empty",
  "taskTypes": ["Array from: news, video, spot, documentary, live, voxpop, tiktok"],
  "languages": ["Array from: amharic, oromo, somali, english"],
  "notes": "Any special instructions mentioned in Amharic"
}

Raw Telegram Post:
"""
${postText}
"""

Return ONLY the raw JSON object, no markdown code block backticks if possible, or standard valid JSON.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const responseText = response.text || '';
      // Clean JSON string
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsedData = JSON.parse(jsonMatch[0]);
        return res.json({ success: true, parsed: parsedData });
      } else {
        return res.status(500).json({ error: 'Failed to parse JSON from AI response', raw: responseText });
      }
    } catch (err: any) {
      console.error('Error in parse-telegram-post:', err);
      return res.status(500).json({ error: err.message || 'Internal AI Error' });
    }
  });

  // AI Route to draft Telegram dispatch message or press statement
  app.post('/api/ai/generate-telegram-post', async (req, res) => {
    try {
      const { taskData } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `
You are the duty dispatch coordinator for Dire Dawa Administration Government Communication Affairs Office (የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ).
Format the following task assignment details into a professional, clear Amharic Telegram dispatch post ready for the team's Telegram group.
Include date, time, venue, assigned journalists, cameramen, driver/vehicle, and mandatory instructions (ሰዓት ይከበር፣ ዜናዎች በፍጥነት ተሰርተው ይላኩ).

Task Details:
${JSON.stringify(taskData, null, 2)}

Output ONLY the formatted Amharic text message.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return res.json({ success: true, text: response.text });
    } catch (err: any) {
      console.error('Error in generate-telegram-post:', err);
      return res.status(500).json({ error: err.message || 'Internal AI Error' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
