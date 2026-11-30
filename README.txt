AI DOCUMENTARY STUDIO V6 FREE
=============================

INSTALL
1. GitHub repository खोलें.
2. Root folder में index.html, style.css और app.js replace करें.
3. README.txt भी replace करें.
4. Commit changes करें और GitHub Pages deploy होने दें.
5. Chrome में वेबसाइट खोलें; जरूरत हो तो hard refresh करें.

V6 FREE FEATURES
- Existing script-to-scenes, automatic/manual scene editing, timeline and Wikimedia Commons image search.
- हर Scene में AI Image Prompt बनता है; Prompt copy करके ChatGPT या Gemini खोल सकते हैं. वहाँ बनी तस्वीर डाउनलोड करके उसी Scene में upload करें.
- No paid API, no API key, no subscription. AI image generation बाहरी ChatGPT/Gemini साइट पर user action से होगी; GitHub Pages app खुद AI image generation API नहीं चलाता.
- Auto Background Music: ऐप Web Audio से original synthesized instrumental score बनाता है और चुने जाने पर video export में audio track जोड़ता है. यह बाहरी copyrighted music file नहीं है.
- Optional user-supplied music file.
- Hindi Speech Preview remains preview-only. Browser SpeechSynthesis audio data को web app सामान्य रूप से export नहीं कर सकता; इसलिए V6 इसे narration audio के रूप में शामिल होने का झूठा दावा नहीं करता. Narration के लिए अलग TTS audio file/service आवश्यक है. Microphone recording feature हटाया गया है.
- Export is blocked if any scene has no image, or if a selected image fails to load.

LIMITATIONS
- ChatGPT/Gemini availability and image-generation limits are controlled by those services and may require sign-in.
- Wikimedia image availability and CORS vary; check each image licence/attribution before publishing.
- Browser MediaRecorder format varies (MP4/WebM). Long renders may fail on Android; use Test Mode first and shorter sections.
- Auto Music is a simple original synthesized ambient score, not a full studio soundtrack.
- This is a static browser app; no files are uploaded to a server automatically.

TEST
- Check scene image search, AI prompt/copy buttons, upload an image into a scene, and ensure missing-image scenes block export.
- Run a short Test Mode render with Auto Music enabled; play the downloaded file and confirm audible audio.
- Static syntax/ZIP validation does not replace testing on the target Android phone.
