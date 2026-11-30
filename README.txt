AI DOCUMENTARY STUDIO V7.1 — AUTOMATIC HINDI NARRATION
====================================================

INSTALL
1. Extract this ZIP.
2. Replace root index.html, style.css, app.js and README.txt in your GitHub Pages repository.
3. Commit changes and wait for Pages deployment.
4. Open the site in Chrome and refresh.

AUTOMATIC NARRATION
- Create Scenes from the script.
- Press “सभी Scenes की AI Narration बनाएं”.
- The app requests Hindi Kokoro voices from TTS.ai and generates MP3 audio for each scene. The previous build incorrectly forced the Piper model for Hindi; this build matches the Hindi voice model returned by the voice catalogue.
- Voice gender defaults to Auto: sad/inspiring scenes choose female; other moods choose male. You can override per scene.
- Emotion cues are sent with each request; actual expressiveness depends on the selected free model.
- No audio file upload is required for generated narration. The per-scene audio upload remains optional as a manual override.
- Generated narration is mixed into the exported video. Background music is reduced while narration plays.

FREE SERVICE LIMITS
- TTS.ai documentation states anonymous free requests are limited to 5,000 characters per IP per day and 500 characters per request, with a 10 requests/minute rate limit.
- This app splits longer scene text into smaller requests and spaces requests to respect the published rate limit.
- The TTS provider receives the narration text. Do not send confidential scripts.
- Availability, Hindi voice list, browser CORS behavior, and free quota are controlled by the external provider and may change. No API key is embedded in the public GitHub repository.

TESTING
- JavaScript syntax was checked. The TTS integration was corrected to use a Hindi-compatible voice/model pairing and a fallback voice lookup.
- This environment could not reach the TTS provider or run Android Chrome, so live TTS generation and Android export are NOT yet verified. If the provider has no Hindi voices, blocks browser-origin requests, or reaches its anonymous quota, the app will show an explicit error rather than silently claiming success. First test with one short scene, then two scenes.
- Confirm generated narration can be heard in preview/export before making a long documentary.

OTHER LIMITATIONS
- GitHub Pages remains static hosting; TTS audio is requested directly from the provider's public anonymous free endpoint.
- MediaRecorder export format depends on Android Chrome support (MP4/WebM).
- Long renders may exceed mobile memory; test short videos first.
