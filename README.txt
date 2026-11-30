AI DOCUMENTARY STUDIO V5.2
==========================

INSTALL
1. GitHub repository खोलें.
2. Root folder में index.html, style.css और app.js replace करें.
3. README.txt भी replace कर सकते हैं.
4. Commit changes करें और GitHub Pages deploy होने दें.
5. Chrome में वेबसाइट खोलें; जरूरत हो तो hard refresh करें.

V5.2 CHANGES
- V5.1 scene editor, Wikimedia image search and slideshow renderer retained.
- Microphone recording option added for narration.
- Recorded narration is attached as the Voiceover file and included in export through the Web Audio audio track.
- Stop recording before rendering. Allow microphone permission.
- Render warns when no Voiceover or Music file is selected because Speech Preview is not exported.
- Audio recording uses browser MediaRecorder; output format depends on Android Chrome support.
- Scene image load is checked again before rendering.

IMPORTANT LIMITATIONS
- Browser SpeechSynthesis preview cannot be directly captured as an audio file by the Web Speech API.
- The microphone recorder records the user's actual microphone voice; it does not convert browser TTS into an audio file.
- For automatic Hindi TTS export, a real TTS service/API and secure backend or a separately generated audio file is required.
- GitHub Pages is static hosting, not a backend.
- The app is a slideshow editor, not generative AI video.
- Long renders may fail on Android; test a short render first.
- Wikimedia image availability and CORS vary. Check licences and attribution before publishing.

TEST
- Test microphone recording, play/confirm the Voiceover file is selected, then make a short test render.
- Verify the downloaded video has an audio stream using a media player or file inspector.
- Actual Android device testing is still required; ZIP and syntax checks do not prove device runtime behavior.
