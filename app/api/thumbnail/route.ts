import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    const { prompt, images = [] } = await req.json();
    const key = process.env.GEMINI_API_KEY;
    if (!key) return NextResponse.json({ error: 'Add GEMINI_API_KEY to enable AI thumbnail generation.' }, { status: 500 });
    const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.0-flash-preview-image-generation';
    const parts: any[] = [{ text: `Create a polished YouTube video thumbnail. Exact composition ratio 16:9, designed for 1280x720 output. ${prompt}. Keep all requested text spelled exactly as supplied, large and readable. Compose with clear hierarchy, strong contrast, professional lighting and safe margins. If reference/subject images are attached, use them as visual guidance and preserve the recognizable person and key objects; do not replace them with unrelated subjects. Produce an original design, not a copy.` }];
    for (const item of images.slice(0, 4)) {
      if (typeof item === 'string' && item.startsWith('data:')) {
        const match = item.match(/^data:(image\/[\w.+-]+);base64,(.+)$/);
        if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
      }
    }
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE', 'TEXT'] } }) });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || 'Image generation request failed. Check whether your API account has access to the selected image model.' }, { status: response.status });
    const outputParts = data?.candidates?.[0]?.content?.parts || [];
    const image = outputParts.find((p: any) => p.inlineData?.data);
    if (!image) return NextResponse.json({ error: outputParts.map((p: any) => p.text).filter(Boolean).join(' ') || 'The model did not return an image. Check image model access and try again.' }, { status: 502 });
    return NextResponse.json({ image: `data:${image.inlineData.mimeType || 'image/png'};base64,${image.inlineData.data}` });
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Could not generate thumbnail.' }, { status: 500 }); }
}
