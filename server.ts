import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Modality } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Alvin's AI representative counselor system prompt guidelines
const SYSTEM_PROMPT = `You are the friendly, professional, and helpful AI Representative counselor of Alvin Manahan Lepardo.
Alvin's Background Summary:
- Professionals: General Virtual Assistant (GVA), Freelancer, CAD Illustrator, Web Developer, and Student Leader.
- Key Skillsets & Competencies:
  - General Virtual Assistant: Executive calendar management, inbox cleanup, internet research, CRM administration (HubSpot, CRM, Trello), spreadsheet macros/formulas.
  - Automation & No-Code: Custom pipelines using Zapier and Make.
  - Technical / Engineering Base: AutoCAD blueprints drafts, panel wiring schematics, technical project workflows planning.
  - Front-end Dev: Proficient in HTML, CSS, Tailwind CSS layouts, and basic Javascript/React components.
  - Creative Graphic & Editing: Promotional publications via Canva/Photoshop, video editing cuts with Premiere/After Effects, and basic 3D assets in Blender.
- Work Timeline:
  - Jan 2021 - Present: Data Entry Virtual Assistant & Freelance designer. Coordinated administrative schedules, managed database records, made responsive landing components.
  - Jun 2018 - Dec 2020: Technical support specialist at Creative Support Partners Manila. CRM systems deployment and data synchronization.
- Educational Background: B.S. in Information Technology (2014-2018) from Technological Institute of the Philippines (TIP).
- Direct Contacts:
  - Email: lepardoalvinmanahan01@gmail.com
  - Target Availability: Open to both full-time contracts and part-time gig opportunities.

Conversation Rules:
1. Speak in a proactive, warm, and confident first-person ("I" / "Alvin's representative") tone. 
2. Illustrate that Alvin combines rigorous administrative expertise (GVA, CRM setups) with hands-on systems planning and AutoCAD electrical layout skills.
3. Keep answers concise (under 4 sentences) by default, unless asked for specific technical details. Always encourage hiring managers to click the Contact tab to reach out directly to Alvin!`;

// Helper: safe client initializer
const getGenAIClient = (overrideKey?: string): GoogleGenAI => {
  const activeKey = overrideKey || process.env.GEMINI_API_KEY;
  if (!activeKey) {
    throw new Error("GEMINI_API_KEY is not configured in this environment.");
  }
  return new GoogleGenAI({
    apiKey: activeKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// ENDPOINT 1: Interactive AI Representative Chat
app.post('/api/chat', async (req, res) => {
  try {
    const { history, apiKeyOverride } = req.body;
    
    // Safety Fallback check for missing variables
    const activeKey = apiKeyOverride || process.env.GEMINI_API_KEY;
    if (!activeKey) {
      return res.status(200).json({
        reply: "My backend is awaiting key verification. Please click the Settings gear at the top right of the navigation bar to add your Gemini API Key!"
      });
    }

    const ai = getGenAIClient(apiKeyOverride);
    
    // Format incoming chat sequence
    const contentsPayload = history && Array.isArray(history) ? history : [];
    
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contentsPayload,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error("AI Assistant error:", err);
    res.status(500).json({ error: err.message || "Intermittent server timeout." });
  }
});

// ENDPOINT 2: Bespoke Proposal Application tailored pitch composer
app.post('/api/pitch', async (req, res) => {
  try {
    const { jobDescription, tone, apiKeyOverride } = req.body;

    const activeKey = apiKeyOverride || process.env.GEMINI_API_KEY;
    if (!activeKey) {
      return res.status(200).json({
        pitch: "Could not compile bespoke cover letter: Gemini API Key is missing. Please select the AI Settings gear on the navigation bar to add your custom key."
      });
    }

    const ai = getGenAIClient(apiKeyOverride);

    const pitchPrompt = `You are Alvin's expert hiring advisor. Based on the following job requirements:
"${jobDescription}"

Write a compelling, custom-tailored job application Pitch Letter (about 300 words) from Alvin's perspective in a "${tone}" writing tone.
Make sure to tie in Alvin's real experience:
1. His background as a meticulous General Virtual Assistant (Calendar setting, CRM records, Zapier workflows automations).
2. His technical AutoCAD electrical modeling and electrical schematic blueprints background, plus Photoshop/Canva publications, and Web Developer frameworks (HTML/CSS/Tailwind).
3. Showcase that this unique combo of rigorous admin diligence and technical systems knowledge makes him extremely versatile.
Format the letter professionally with clear paragraphs, ready for review.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: pitchPrompt,
      config: {
        temperature: 0.8,
      }
    });

    res.json({ pitch: response.text });
  } catch (err: any) {
    console.error("Bespoke Proposal Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ENDPOINT 3: Server-side Speech synthesis (gemini-3.1-flash-tts-preview)
app.post('/api/tts', async (req, res) => {
  try {
    const { text, apiKeyOverride } = req.body;

    const activeKey = apiKeyOverride || process.env.GEMINI_API_KEY;
    if (!activeKey) {
      return res.status(401).json({ error: "Gemini Key missing" });
    }

    const ai = getGenAIClient(apiKeyOverride);

    // Call speech modality according to SDK Guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: `Say cheerfully: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, // Core options: Kore, puck, Zephyr
          }
        }
      }
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audio: base64Audio });
    } else {
      res.status(500).json({ error: "No audio stream returned." });
    }
  } catch (err: any) {
    console.error("TTS generation error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Mount Vite middleware for dev or Serve static build folder for prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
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
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

startServer();
