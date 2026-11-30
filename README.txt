AI DOCUMENTARY STUDIO V5.1
==========================

INSTALL
1. GitHub repository खोलें.
2. Root folder में index.html, style.css और app.js को replace करें.
3. README.txt भी replace कर सकते हैं.
4. Commit changes करें और GitHub Pages deploy होने दें.
5. Chrome में वेबसाइट खोलें; जरूरत हो तो hard refresh करें.

V5.1 IMPROVEMENTS
- Wikimedia Commons image search with editable English keywords.
- Candidate images are loaded and checked before being offered.
- Clear error messages for search, image and render failures.
- Selected images are checked again before rendering.
- Scene title, narration, keywords and duration can be edited.
- Add, delete, reorder scenes and choose image alternatives.
- Hindi browser speech preview.
- Optional uploaded voiceover and background music.
- 480p/720p, 24/30 FPS, 5-second-per-scene test render.
- Render progress and downloadable file size display.

LIMITATIONS
- This is a browser-based slideshow editor, not generative AI video.
- It does not perform AI research or automatically write factual scripts.
- Browser speech preview is not embedded in the exported video.
- Upload an MP3/WAV voiceover for narration in the exported video.
- Wikimedia availability and CORS depend on the source and browser.
- Check image licences and attribution before publishing.
- Long renders may fail or be interrupted on Android; test short videos first.
- GitHub Pages is static hosting. Real AI APIs require a secure backend.
- Never put secret API keys in public JavaScript.

VALIDATION
This package can be checked for ZIP integrity and JavaScript syntax.
Actual rendering must still be tested in Android Chrome on the user's device.
