AI DOCUMENTARY STUDIO V3
========================
UPLOAD
1. ZIP extract करें।
2. GitHub repository के root में सभी 5 files upload करके पुराने files replace करें:
   index.html, style.css, app.js, manifest.json, sw.js
3. Commit changes करें।
4. GitHub Pages को Chrome Incognito में खोलें।

FEATURES
- Automatic / Manual scene editing
- Scene add, delete, reorder
- Scene title, narration, duration, visual prompt edit
- Script paragraphs से scene cards बनाना
- Optional still image per scene
- Voiceover और music audio upload
- Browser local video render and download
- MP4 only if browser supports it; otherwise WebM
- JSON edit plan export

LIMITS
- यह local browser renderer है, AI video generator नहीं।
- AI research/script API, prompt-to-3D video generation और YouTube auto-upload कनेक्ट नहीं हैं।
- Visual prompt केवल निर्देश है; असली AI footage नहीं बनाता।
- Narration के लिए voiceover audio upload करें; speech preview rendered video में शामिल नहीं होता।
- Android पर पहले 5-second test render करें; 20–30 मिनट का render device की RAM/battery पर निर्भर करेगा।
- GitHub Pages static hosting है; API secrets या server-side rendering नहीं चलाता।
