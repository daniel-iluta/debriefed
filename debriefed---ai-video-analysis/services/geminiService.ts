
import { GoogleGenAI, Type } from "@google/genai";
import { UserPlan, AnalysisResult } from "../types";

// In a real application, the API Key would be strictly server-side in a Supabase Edge Function.
// For this demonstration, we assume it's available via process.env.
const API_KEY = process.env.API_KEY || "";

export const performAnalysis = async (videoFile: File, plan: UserPlan): Promise<AnalysisResult> => {
  if (!API_KEY) {
    // Return mock data for UI demo if no API key is set
    return getMockAnalysis();
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Convert File to Base64
  const base64Data = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.readAsDataURL(videoFile);
  });

  const prompt = `
    ACT AS A BRUTALLY HONEST SOCIAL MEDIA CONSULTANT.
    ANALYZE THIS SHORT-FORM VIDEO FOR VIRAL POTENTIAL ON TIKTOK/REELS/SHORTS.
    
    TONE: DIRECT, PROFESSIONAL, HONEST, NO SUGARCOATING.
    FOCUS: HOOK, STORYLINE, RETENTION, PACING, CLARITY, ENGAGEMENT TRIGGERS, CALL TO ACTION.
    
    FOR ANY SCORE < 8/10:
    1. EXPLAIN WHY IT FAILED.
    2. REFERENCE SPECIFIC MOMENTS.
    3. EXPLAIN THE VIEWER'S PSYCHOLOGY (WHY THEY SCROLLED).
    4. GIVE CONCRETE, ACTIONABLE FIXES.
    5. PROVIDE A SPECIFIC SCRIPT EXAMPLE OF WHAT TO DO INSTEAD.

    OUTPUT MUST BE VALID JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: videoFile.type } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scores: {
              type: Type.OBJECT,
              properties: {
                HOOK: { type: Type.NUMBER },
                STORYLINE: { type: Type.NUMBER },
                RETENTION: { type: Type.NUMBER },
                PACING: { type: Type.NUMBER },
                CLARITY: { type: Type.NUMBER },
                ENGAGEMENT_TRIGGERS: { type: Type.NUMBER },
                CALL_TO_ACTION: { type: Type.NUMBER }
              },
              required: ["HOOK", "STORYLINE", "RETENTION", "PACING", "CLARITY", "ENGAGEMENT_TRIGGERS", "CALL_TO_ACTION"]
            },
            feedback: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  reason: { type: Type.STRING },
                  viewer_psychology: { type: Type.STRING },
                  actionable_fix: { type: Type.STRING },
                  example: { type: Type.STRING }
                },
                required: ["category", "score", "reason", "viewer_psychology", "actionable_fix", "example"]
              }
            },
            summary: { type: Type.STRING }
          },
          required: ["scores", "feedback", "summary"]
        }
      }
    });

    if (!response.text) throw new Error("No response text from Gemini");
    return JSON.parse(response.text.trim());
  } catch (err) {
    console.error("Gemini Analysis Error:", err);
    throw err;
  }
};

const getMockAnalysis = (): AnalysisResult => {
  return {
    scores: {
      HOOK: 4,
      STORYLINE: 7,
      RETENTION: 5,
      PACING: 8,
      CLARITY: 9,
      ENGAGEMENT_TRIGGERS: 3,
      CALL_TO_ACTION: 2
    },
    feedback: [
      {
        category: "HOOK",
        score: 4,
        reason: "The first 3 seconds are dead air. You are staring at the camera adjusting your lighting.",
        viewer_psychology: "Viewers have a 1.5-second attention span. If they see setup, they assume the content is amateur and scroll instantly.",
        actionable_fix: "Cut the setup. Start with the most controversial or visually stunning frame immediately.",
        example: "Instead of 'Hey guys, so today I wanted to...', start with 'Everything you know about [Topic] is a lie.'"
      },
      {
        category: "ENGAGEMENT_TRIGGERS",
        score: 3,
        reason: "You aren't asking for participation. The video is a one-way lecture.",
        viewer_psychology: "Algorithms reward comments. If you don't give people a reason to talk, you get no boost.",
        actionable_fix: "Add a 'binary choice' question halfway through to spark debate in the comments.",
        example: "Stop and ask: 'Do you agree with this? Type YES or NO in the comments right now.'"
      },
      {
        category: "CALL_TO_ACTION",
        score: 2,
        reason: "The CTA is rushed and whispered at the very end.",
        viewer_psychology: "By the time you ask them to follow, they've already moved on mentally.",
        actionable_fix: "Integrate the CTA into the value prop. Give them a reason why following benefits THEM.",
        example: "Try: 'Follow for part 2 where I show you how to automate this entire process.'"
      }
    ],
    summary: "Your video has decent technical quality, but the pacing and hook are amateur. You're losing 80% of your audience before the first sentence is even finished. Tighten the edit and start with a punch, or stay at 200 views forever."
  };
};
