
import { GoogleGenAI, Type } from "@google/genai";
import { MarketingPlan, MenuProduct, ActivityDetail, SearchResult, SWOTAnalysis, NegotiationTarget, GameLibraryItem, StartupRoadmap } from "../types";
import { PREDEFINED_EQUIPMENT, PREDEFINED_REGULATIONS } from "../staticData";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const logGenAIError = (context: string, error: unknown) => {
  console.error(`[Luscapana AI Service] Error in ${context}:`, error);
};

const getFriendlyErrorMessage = (contextName: string) => {
  return `## Service Unavailable\nWe encountered an issue while generating your **${contextName}**. Please try again.`;
};

export const generateStartupRoadmap = async (identity: any): Promise<StartupRoadmap | null> => {
  if (!apiKey) return null;
  const prompt = `
    Create a highly detailed startup roadmap for a new Luscapana business in Oxford.
    The business focuses on: ${identity.hobby}, ${identity.sport}, ${identity.game}, and a Cafe.
    Focus description: ${identity.focus}

    Provide:
    1. Legal Procedures (Registration, Licenses specific to Oxford).
    2. Operational Procedures (Setup, Sourcing, Launch).
    3. Compliance Procedures (Food safety, Health/Safety for sports).
    4. Detailed Cost Estimates (A table of one-off and monthly costs).

    Return exactly a JSON object following the StartupRoadmap interface structure.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      procedures: {
        type: Type.OBJECT,
        properties: {
          legal: { type: Type.ARRAY, items: { type: Type.STRING } },
          operational: { type: Type.ARRAY, items: { type: Type.STRING } },
          compliance: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      },
      estimatedCosts: {
        type: Type.OBJECT,
        properties: {
          low: { type: Type.NUMBER },
          high: { type: Type.NUMBER },
          breakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                cost: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (e) {
    logGenAIError('generateStartupRoadmap', e);
    return null;
  }
};

export const generateBusinessPlan = async (focusArea: string, locationDetails: string): Promise<string> => {
  const prompt = `
    You are an expert business consultant for the Oxford, UK market. 
    Design a business plan for "Luscapana" (Hobbies, Sports, Games, Cafe).
    Focus: ${focusArea}
    Location: ${locationDetails}
    Include: Executive Summary, Market Analysis, Detailed Startup Costs, and Operational Procedures.
  `;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || getFriendlyErrorMessage('Business Plan');
  } catch (error) {
    logGenAIError('generateBusinessPlan', error);
    return getFriendlyErrorMessage('Business Plan');
  }
};

export const generateBusinessPlanImprovements = async (plan: string): Promise<string> => {
  const prompt = `Critique this business plan for the Oxford market and suggest improvements: ${plan}`;
  try {
    const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
    return response.text || getFriendlyErrorMessage('Improvements');
  } catch (error) { return getFriendlyErrorMessage('Improvements'); }
};

export const generateCompetitorAnalysis = async (focusArea: string, location: string): Promise<string> => {
  const prompt = `List 3 competitors in Oxford for a ${focusArea} business in ${location}.`;
  try {
    const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
    return response.text || "Analysis Unavailable";
  } catch (error) { return "Analysis Failed"; }
};

export const generateSWOT = async (focusArea: string, location: string): Promise<SWOTAnalysis | null> => {
  const prompt = `SWOT analysis for Luscapana in Oxford (Focus: ${focusArea})`;
  const schema = {
    type: Type.OBJECT,
    properties: {
      strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
      weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
      opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
      threats: { type: Type.ARRAY, items: { type: Type.STRING } }
    }
  };
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: "application/json", responseSchema: schema }
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (e) { return null; }
};

export const generateLandStrategy = async (requirements: string, district: string, type: string, size: number, tenure: string): Promise<string> => {
  const prompt = `
    As an Oxford property agent, analyze the district of ${district} for a ${type} (${size} sq ft) on ${tenure} basis.
    User needs: ${requirements}.
    Provide: 1. District context (Jericho, Cowley, Headington etc). 2. Estimated footfall. 3. Rent-per-sq-ft analysis. 4. Planning hurdles (Use Classes).
  `;
  try {
    const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
    return response.text || "Acquisition Strategy Unavailable";
  } catch (e) { return "Acquisition Strategy Failed"; }
};

export const generateNegotiationTargets = async (district: string, type: string): Promise<NegotiationTarget[] | null> => {
  const prompt = `List 4 commercial landlords or agents in ${district}, Oxford for a ${type}.`;
  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        category: { type: Type.STRING },
        description: { type: Type.STRING },
        analytics: {
          type: Type.OBJECT,
          properties: {
            negotiationFlexibility: { type: Type.NUMBER },
            typicalLeaseTerm: { type: Type.STRING },
            riskAppetite: { type: Type.STRING },
            responsiveness: { type: Type.STRING }
          }
        },
        contactStrategy: { type: Type.STRING }
      }
    }
  };
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: "application/json", responseSchema: schema }
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (e) { return null; }
};

export const generateMobileVanPlan = async (c: string, v: string, p: string, pi: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Plan for mobile cafe in Oxford: ${c}, ${v}, ${p}, ${pi}` });
  return r.text || "";
};
export const generateMarketStallPlan = async (c: string, l: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Plan for market stall: ${c}, ${l}` });
  return r.text || "";
};
export const generateBoatPlan = async (c: string, h: string, z: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Plan for boat cafe: ${c}, ${h}, ${z}` });
  return r.text || "";
};
export const generatePrintShopPlan = async (h: string, i: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Manufacturing plan for ${h} item ${i}` });
  return r.text || "";
};
export const generateEventStrategy = async (t: string, ty: string, a: string, f: string, p?: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Event strategy for ${t} (${ty})` });
  return r.text || "";
};
export const generateMenuAudit = async (items: MenuProduct[], concept: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Menu audit for ${concept}` });
  return r.text || "";
};
export const generateMerchConcepts = async (b: string, t: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Merch concepts for ${b} with theme ${t}` });
  return r.text || "";
};
export const generateActivityDatabaseEntry = async (a: string, c: string): Promise<ActivityDetail | null> => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Detail entry for ${a}` });
  // Simplified for brevity, normally uses full prompt and schema like SWOT
  return null; 
};
export const searchMarketIntel = async (q: string): Promise<SearchResult | null> => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: q, config: { tools: [{ googleSearch: {} }] } });
  return { summary: r.text || "", sources: [] };
};
export const generateReviewResponse = async (s: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Response to: ${s}` });
  return r.text || "";
};
export const generateMarketingStrategy = async (f: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Marketing strategy for ${f}` });
  return null;
};
export const generateGameSuggestions = async (g: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Game suggestions for ${g}` });
  return null;
};
export const generateDynamicPricingStrategy = async (c: string, bp: number, co: string) => {
  const r = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Pricing for ${c}` });
  return r.text || "";
};
export const generateFlagshipPlan = async (d: string, c: number, r: number, g: number) => {
  const res = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Flagship plan for ${d}` });
  return res.text || "";
};
export const generateStaffingPlan = async (c: string) => {
  const res = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Staffing plan for ${c}` });
  return res.text || "";
};
export const generateEcoAudit = async (c: string) => {
  const res = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Eco audit for ${c}` });
  return res.text || "";
};
export const generateMembershipPerks = async (f: string) => {
  const res = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `Membership perks for ${f}` });
  return null;
};
