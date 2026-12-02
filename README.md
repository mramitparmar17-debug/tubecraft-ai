# TubeCraft AI — YouTube SEO & Thumbnail Studio

A Next.js starter application for generating YouTube SEO packages and AI thumbnails using Google's Gemini API.

## What works
- Responsive creator dashboard and project workspace.
- AI generation for 10 titles, description, hashtags, tags, keywords and a heuristic AI score.
- AI thumbnail generation endpoint with optional reference and subject images (requires an image-capable Gemini model enabled for your API key).
- Download thumbnail cropped to an exact 1280 × 720 PNG canvas.
- Save and delete projects in browser local storage.
- API keys stay on the server; never put them in `NEXT_PUBLIC_` variables.

## Requirements
- Node.js 20.9 or newer.
- A Gemini API key from https://aistudio.google.com/apikey.
- A Gemini image-generation model enabled for your account for thumbnail generation. Model availability and naming can vary by account/region; configure `GEMINI_IMAGE_MODEL` accordingly.

## Run locally
1. Install Node.js LTS from https://nodejs.org/.
2. Extract this project folder.
3. Open a terminal inside the `tubecraft-ai` folder.
4. Run `npm install`.
5. Copy `.env.example` to `.env.local`.
6. Open `.env.local` and replace `your_gemini_api_key_here` with your API key. Keep this file private.
7. Run `npm run dev`.
8. Open http://localhost:3000.

## Publish with GitHub + Vercel (no server setup)
1. Create a GitHub account at https://github.com/ if needed.
2. Click **New repository**, name it `tubecraft-ai`, choose **Private** or **Public**, then create it.
3. Upload the contents of this project folder to the repository (not the outer ZIP file). You can use **Add file → Upload files** on GitHub. Drag all project files and folders into the upload area, then commit.
4. Sign in at https://vercel.com/ using GitHub.
5. Choose **Add New → Project**, import `tubecraft-ai` and click **Deploy**.
6. In Vercel, open the project → **Settings → Environment Variables**.
7. Add `GEMINI_API_KEY` with your Gemini key. Add `GEMINI_TEXT_MODEL` as `gemini-2.5-flash` (or a text model enabled for your account). Add `GEMINI_IMAGE_MODEL` as an image-generation model enabled for your account.
8. Save, then open **Deployments** and choose **Redeploy** so the variables take effect.
9. Open the Vercel domain. Your app is live.

## Important notes
- Never upload `.env.local` or share your Gemini API key. `.gitignore` excludes environment files.
- The app currently saves projects in the browser where they were created. It does not yet have cloud accounts or cross-device sync.
- Thumbnail generation depends on model access, API quotas, supported image input/output, and provider policies. If the default image model is unavailable, change `GEMINI_IMAGE_MODEL` to a model currently available in your Google AI Studio account.
- AI-generated SEO scores are guidance, not official YouTube ranking scores. Trending status and keyword search volume are not claimed without live data.
- YouTube Data API competitor research, team accounts, subscription billing and cloud database sync are not included in this first release.

## Environment variables
| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Secret Google Gemini API key |
| `GEMINI_TEXT_MODEL` | Text generation model (default `gemini-2.5-flash`) |
| `GEMINI_IMAGE_MODEL` | Image-capable generation model available to your account |
