AI DOCUMENTARY STUDIO V7 BETA
=============================

INSTALL ON GITHUB PAGES
1. Open your GitHub repository: AI-Documentary-Studio-.
2. Replace root index.html, style.css, app.js and README.txt with these V7 files.
3. Commit changes and wait for GitHub Pages deployment.
4. Open the website in Chrome and refresh.

V7 CHANGES
- Keeps V6.1 script-to-scenes, scene editor, Wikimedia image search, AI image prompt, automatic original background music, optional music upload, and video export.
- Each scene now has an emotion selector: normal/calm, historical/serious, suspense, sad/emotional, inspiring, energetic.
- Each scene has a Male/Female voice preference field. Browser speech preview tries to choose a matching Hindi system voice when the device exposes one. Voice availability/names vary by Android/browser.
- Each scene accepts a narration MP3/WAV file. Uploaded scene narration is mixed into the exported video.
- Background music is automatically ducked (lowered) while a scene narration audio file is playing, then raised again between narrated scenes.
- Narration is optional per scene; a scene without an audio file will not have spoken narration.

IMPORTANT AI VOICE LIMITATION
This V7 ZIP does NOT contain an automatic AI text-to-speech generator. GitHub Pages is static hosting and cannot securely keep a private TTS API key. Browser SpeechSynthesis preview cannot be captured as an exportable narration track. Therefore, for now, generate each scene's Hindi narration as MP3/WAV using a TTS service and upload it to that scene. The emotion and gender settings are scene metadata / preview preferences; they do not automatically transform the uploaded voice. No paid service or API key is silently used. A real automatic AI voice generator requires choosing a TTS provider and connecting a secure backend or a provider-supported public endpoint.

TEST BEFORE PUBLISHING
1. Use a short script (2 scenes), add a picture to each scene.
2. Generate two Hindi narration MP3/WAV files and upload one to each scene.
3. Keep Auto Music enabled and Test Mode enabled.
4. Render, download, and play the result. Check that both narration clips are audible and music is quieter while narration plays.
5. Test on the target Android phone. Static validation cannot guarantee the phone's codec/audio behavior.

LIMITATIONS
- Android MediaRecorder may export WebM or MP4 depending on browser support.
- Long documentary renders can fail or consume substantial phone memory; test short sections first.
- Scene narration audio is played from the start of each scene; set scene duration long enough for the narration clip.
- This browser app does not upload user media to a server.
