import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    const { topic, category, language, audience, duration, primaryKeyword, secondaryKeywords, location, tone, emoji } = await req.json();
    if (!topic?.trim()) return NextResponse.json({ error: 'Please enter what your video is about.' }, { status: 400 });
    const key = process.env.GEMINI_API_KEY;
    if (!key) return NextResponse.json({ error: 'Gemini API key is missing. Add GEMINI_API_KEY in your .env.local file or Vercel environment variables.' }, { status: 500 });
    const model = process.env.GEMINI_TEXT_MODEL || 'gemini-2.5-flash';
    const prompt = `You are an expert YouTube SEO strategist. Create a truthful, useful publishing package in ${language || 'English'}. Video details: Topic: ${topic}; Category: ${category}; Audience: ${audience}; Duration: ${duration}; Primary keyword: ${primaryKeyword || 'derive naturally'}; Secondary keywords: ${secondaryKeywords || 'derive naturally'}; Location: ${location || 'not specified'}; Tone: ${tone || 'engaging'}; Emojis: ${emoji ? 'allowed' : 'avoid'}. Return ONLY valid JSON with this schema: {"titles":[{"text":"...","type":"SEO Focused"}],"description":"...","hashtags":["#..."],"tags":["..."],"keywords":["..."],"seoScore":0,"scoreReason":"...","improvements":["..."]}. Provide 10 varied titles, 10-15 relevant hashtags, and tags whose comma-separated total is at most 500 characters. Do not claim that keywords are trending or have search volume unless verified. Do not promise rankings or views. Description should have a strong opening, natural summary, relevant keywords, CTA and hashtags. Avoid keyword stuffing.`;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.8 } }) });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || 'Gemini request failed.' }, { status: response.status });
    const raw = data?.candidates?.[0]?.content?.parts?.map((p: {text?: string}) => p.text || '').join('') || '';
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
    return NextResponse.json(JSON.parse(cleaned));
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Could not generate the SEO package.' }, { status: 500 }); }
}
