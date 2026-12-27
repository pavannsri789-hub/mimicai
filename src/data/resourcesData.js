// Extracted from https://priyaanshai.vercel.app/free, /skills, and /gemini

export const START_HERE_GUIDES = [
  {
    "id": "install-everything",
    "title": "Install everything",
    "badge": "Setup · Free",
    "url": "https://priyaanshai.vercel.app/setup",
    "description": "One prompt to install Node.js 22+, FFmpeg, Python 3.11, Chrome, HyperFrames, Whisper, Demucs, and Motion Canvas.",
    "prompt": "Do all the necessary installation.\nRun this command first: npx skills add heygen-com/hyperframes\nThen set up this computer to make animated videos with HyperFrames and Motion Canvas.\n1. Check Node.js 22+, FFmpeg, Python 3.11 and Chrome. Install anything missing.\n2. Run: npx --yes hyperframes@0.8.143 doctor and fix anything it reports.\n3. Make a Python venv in ~/video-tools with: torch torchaudio librosa demucs.\n4. Install whisper.cpp (whisper-cli) and download the ggml-large-v3 model.\n5. Create a Motion Canvas test project in ~/motion-canvas with: npm init @motion-canvas@latest, install it, and check that the editor opens.\nTell me at the end what works and what failed."
  },
  {
    "id": "skills-start-here",
    "title": "Skills: Start Here prompt",
    "badge": "Reusable Skills",
    "url": "https://priyaanshai.vercel.app/skills#guide",
    "description": "Sets up .claude/skills so every skill you add runs via /<skill-name>.",
    "prompt": "I want to build a set of reusable video-editing skills in Claude Code. A skill is a folder in .claude/skills/<name>/ with a SKILL.md that tells you exactly how to do one kind of edit, so I can run it later with /<name> and a clip.\n\nBefore we start:\n1. Check that ffmpeg and Node are installed. Install them if they're missing.\n2. Create a .claude/skills folder in this project.\n3. For every skill I describe, write the SKILL.md with a short description line (when to use it), the step-by-step method, and the render settings. Include any helper scripts the skill needs inside its own folder.\n4. After creating a skill, test it once on a short clip I give you and show me the result.\n\nI'll send the skills one by one."
  },
  {
    "id": "make-videos-with-muse",
    "title": "Make videos with Muse",
    "badge": "Lyric + Documentary",
    "url": "https://priyaanshai.vercel.app/muse",
    "description": "Step-by-step prompts to generate lyric videos and documentaries with muse.ai (get a plan first, approve, then render).",
    "prompt": "The song's MP3 is attached and the full lyrics are above.\n\nNow I want you to analyse this song, understand the lyrics, and then give me an artifact with the character prompts and the full plan. I will approve it first, and then we will make the complete song video.\n\nIn the artifact show me:\n1. The mood of the song, and what every line means.\n2. A character sheet prompt for each person: face, hair, clothes, colours. They must look the same in every scene.\n3. The art style in one block, plus a list of what must never appear.\n4. A scene map: the time, the lyric line, what we see, and how the camera moves.\n\nVideo: vertical 9:16, 1080x1920.\nStyle: hand-painted 2D anime [change this to your style].\nLyrics: handwritten font, with a soft blur fade-in on every line.\n\nDon't make any images or videos until I approve."
  },
  {
    "id": "muse-setup",
    "title": "Muse setup (Mac + Windows)",
    "badge": "Setup Guide",
    "url": "https://priyaanshai.vercel.app/muse-setup",
    "description": "Clean Chrome profile setup, sign-up steps, and the exact reset sequence if region-blocked.",
    "prompt": "1. Create a fresh Chrome profile named Muse. 2. Open muse.ai and sign up with a fresh email. 3. In India try without a VPN first; if blocked elsewhere: VPN off -> Settings -> Data controls -> Reset Muse -> Log out -> VPN on (USA) -> Log in."
  },
  {
    "id": "claude-code-free",
    "title": "Claude Code without a plan",
    "badge": "FreeModel Tested",
    "url": "https://priyaanshai.vercel.app/model",
    "description": "PowerShell/Terminal commands to test Claude Code via freemodel.in (only for dummy practice projects).",
    "prompt": "irm https://claude.ai/install.ps1 | iex\n$env:ANTHROPIC_AUTH_TOKEN = \"fm_YOUR_KEY\"\n$env:ANTHROPIC_BASE_URL = \"https://freemodel.in\"\n$env:ANTHROPIC_MODEL = \"claude-haiku-5.5\"\n$env:ANTHROPIC_DEFAULT_HAIKU_MODEL = \"claude-haiku-5.5\"\nclaude"
  },
  {
    "id": "codex-free-plan",
    "title": "Codex free plan lyric videos",
    "badge": "Codex · Free",
    "url": "https://priyaanshai.vercel.app/codex",
    "description": "Setup prompt and hand-drawn canvas animation skill to render lyric videos on the free ChatGPT Codex desktop plan.",
    "prompt": "Set up this computer to make animated videos.\n1. Check Node.js 22+, FFmpeg, Python 3.11 and Chrome. Install anything missing.\n2. Run: npx skills add heygen-com/hyperframes -g -y -a codex\n3. Run: npx --yes hyperframes@0.8.143 doctor and fix anything it reports. Skip Docker, Kokoro and MusicGen, they are optional.\n4. Make a Python venv in ~/video-tools with: torch torchaudio librosa demucs.\n5. Install whisper.cpp (whisper-cli) and download the ggml-large-v3 model.\nTell me at the end what works and what failed."
  },
  {
    "id": "12-free-github-repos",
    "title": "12 free GitHub repos",
    "badge": "Video Editor Kit",
    "url": "https://priyaanshai.vercel.app/editor",
    "description": "Turns your AI into a full video editor (yt-dlp, Whisper, WhisperX, FFmpeg Skill, Ghost Editor, Claude Shorts, HyperFrames, Remotion, Motion Skills, Three.js Skills, Video Toolkit, Awesome Video Skills).",
    "prompt": "Set up a video editing kit for me.\nInstall yt-dlp, ffmpeg, openai/whisper and m-bain/whisperX.\nAdd these skills: kajisho5/ffmpeg-skill, kurbaitaev/ghost-editor, agricidaniel/claude-shorts, heygen-com/hyperframes, remotion-dev/skills, iart-ai/motion-skills, cloudai-x/threejs-skills.\nClone digitalsamba/claude-code-video-toolkit.\nThen test each one on a 10-second clip and tell me what failed."
  },
  {
    "id": "which-ai-for-which-job",
    "title": "Which AI for which job",
    "badge": "Comparison Guide",
    "url": "https://priyaanshai.vercel.app/astra",
    "description": "13 jobs and which AI tool fits each (Claude Code, GPT-6.3 Astra, Google Flow, Muse, Nano Banana, ElevenLabs v3, etc.).",
    "prompt": "https://priyaanshai.vercel.app/astra"
  }
];

export const ALL_SKILLS = [
  {
    "category": "Animated videos",
    "title": "Nvidia boss “11 days of GTA 6” Roblox one-take story reel",
    "tag": "/roblox-town",
    "url": "https://priyaanshai.vercel.app/skills#roblox-town",
    "description": "A funny 9:16 Roblox-style 3D story reel told in ONE continuous camera move with no cuts, like the Jensen Huang “11 din GTA khelta raha” video: blocky Roblox characters in a small clean town, a giant billboard that acts as the story's clock (the date and the share price change on it, so time jumps need no cuts), stickers on the key facts, and an ending that pushes into the hero's sunglasses and turns back into the first frame so the reel loops."
  },
  {
    "category": "Animated videos",
    "title": "Zero Se Freelance style anime reel",
    "tag": "/anime-reel",
    "url": "https://priyaanshai.vercel.app/skills#anime-reel",
    "description": "An anime-style episode with original characters drawn in code and lip-synced to your voice lines, like the Zero Se Freelance series."
  },
  {
    "category": "Animated videos",
    "title": "Panchatantra Madhubani kahani (Monkey & Crocodile)",
    "tag": "/madhubani-kahani",
    "url": "https://priyaanshai.vercel.app/skills#madhubani-kahani",
    "description": "A Panchatantra-style story told as a living Madhubani painting: double black outlines, patterned fills, fish-scale water and a red-yellow folk border."
  },
  {
    "category": "Animated videos",
    "title": "Premanand Ji style animated katha",
    "tag": "/katha-video",
    "url": "https://priyaanshai.vercel.app/skills#katha-video",
    "description": "A pravachan clip turned into an animated story: the characters act out the kahani, the speaker talks from a lip-synced corner badge, and Hindi captions follow every word."
  },
  {
    "category": "Animated videos",
    "title": "Something Just Like This crayon lyric video",
    "tag": "/lyric-video",
    "url": "https://priyaanshai.vercel.app/skills#lyric-video",
    "description": "A hand-drawn crayon lyric video on a dark chalkboard: every word writes on as it's sung, and each line gets its own little drawing."
  },
  {
    "category": "Animated videos",
    "title": "Bengaluru → California watercolour map journey",
    "tag": "/watercolor-map",
    "url": "https://priyaanshai.vercel.app/skills#watercolor-map",
    "description": "A painted watercolor world map: a pin drops on the start city, a plane flies the real great-circle route, and the destination washes in with colour."
  },
  {
    "category": "Animated videos",
    "title": "Tech Samachar style Hinglish news report",
    "tag": "/news-report",
    "url": "https://priyaanshai.vercel.app/skills#news-report",
    "description": "A Hinglish tech-news report in Fireship style: flat dark background, screenshot cards with red boxes and highlights, memes, and a hard cut every two seconds, with you as the anchor."
  },
  {
    "category": "Animated videos",
    "title": "Talking-head edit",
    "tag": "/talking-head-edit",
    "url": "https://priyaanshai.vercel.app/skills#talking-head-edit",
    "description": "Your raw clip, fully edited: captions on every word, the screen splits into two windows to show what you're talking about, and demo videos play full screen. Your face is never re-coloured."
  },
  {
    "category": "Animated videos",
    "title": "Raj Shamani “Two Winners” podcast explainer",
    "tag": "/podcast-explainer",
    "url": "https://priyaanshai.vercel.app/skills#podcast-explainer",
    "description": "A podcast clip turned into an animated explainer, like the Raj Shamani “Two Winners” video: simple stick-figure metaphors for every idea, bold kinetic captions, and the host drawn as a cartoon in a live corner window."
  },
  {
    "category": "Animated videos",
    "title": "Raj Shamani “ladke ko kab jaanoge” comic reel",
    "tag": "/podcast-comic",
    "url": "https://priyaanshai.vercel.app/skills#podcast-comic",
    "description": "A podcast clip retold as a 9:16 comic book, like the Raj Shamani “ladke ko kab jaanoge” reel: the guest drawn in the studio below (bookshelf, Break the Cage poster, mic), and a new comic panel slams in on top for every point he makes, with a burst word and Hindi speech-bubble captions."
  },
  {
    "category": "Animated videos",
    "title": "Barsaat (Banjaare) Hindi lyric video",
    "tag": "/hindi-lyric-video",
    "url": "https://priyaanshai.vercel.app/skills#hindi-lyric-video",
    "description": "A calm Hindi lyric video like Banjaare's “Barsaat”: Devanagari lines write on over old paper while rain falls and footprints walk across the page with the song."
  },
  {
    "category": "Animated videos",
    "title": "Puneet Superstar Baba Pusho reel",
    "tag": "/pusho-reel",
    "url": "https://priyaanshai.vercel.app/skills#pusho-reel",
    "description": "A Puneet Superstar “Baba Pusho” cartoon reel with the full class: Baba Pusho teaching, his students reacting, Hindi captions on every word, a new scene for every line."
  },
  {
    "category": "Animated videos",
    "title": "Attack on Titan style anime episode",
    "tag": "/titan-anime",
    "url": "https://priyaanshai.vercel.app/skills#titan-anime",
    "description": "An anime episode set in an Attack on Titan-style world: giant walls, green capes, horses, flags and titans, with your own original characters telling the story."
  },
  {
    "category": "Animated videos",
    "title": "“How will the Tesla fly?” explainer",
    "tag": "/personal-explainer",
    "url": "https://priyaanshai.vercel.app/skills#personal-explainer",
    "description": "An explainer in your own voice, like “How will the Tesla fly?”: real footage with credit, clean diagrams that build step by step, numbers that pop, and you as the narrator."
  },
  {
    "category": "Animated videos",
    "title": "Inaam (Anuv Jain) pencil-sketch lyric video",
    "tag": "/sketch-music-video",
    "url": "https://priyaanshai.vercel.app/skills#sketch-music-video",
    "description": "A pencil-sketch lyric video like Anuv Jain's “Inaam”: soft graphite drawings of the song's story fill the page while the lyrics are handwritten next to them, line by line."
  },
  {
    "category": "Animated videos",
    "title": "Let Me Love You kinetic lyrics",
    "tag": "/kinetic-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#kinetic-lyrics",
    "description": "Big kinetic typography for an English song, like Justin Bieber's “Let Me Love You”: every word punches in on the beat in chunky letters on black, with paint splats and confetti."
  },
  {
    "category": "Animated videos",
    "title": "India's Got Latent cartoon roast reel",
    "tag": "/latent-reel",
    "url": "https://priyaanshai.vercel.app/skills#latent-reel",
    "description": "A roast-show clip turned into a cartoon, like Samay Raina's India's Got Latent: the guest at the mic on the left, the host reacting on the right, the show's stage behind them."
  },
  {
    "category": "Animated videos",
    "title": "India's Got Latent (MC Stan episode) comic reel",
    "tag": "/latent-comic",
    "url": "https://priyaanshai.vercel.app/skills#latent-comic",
    "description": "An India's Got Latent clip retold as a 9:16 comic book, like the MC Stan episode reels: Samay Raina and the judges at the show's desk on top, a close-up of whoever is talking below with a gag for every line, halftone dots, bursts and speech-bubble captions."
  },
  {
    "category": "Animated videos",
    "title": "Drishyam 3 comic book reel",
    "tag": "/comic-reel",
    "url": "https://priyaanshai.vercel.app/skills#comic-reel",
    "description": "A famous movie scene retold as a comic book, like the Drishyam 3 reel: halftone panels, speed lines, BOOM bursts and speech bubbles for every line of dialogue."
  },
  {
    "category": "Animated videos",
    "title": "Kulhad chai sketch → motion graphic",
    "tag": "/sketch-to-motion",
    "url": "https://priyaanshai.vercel.app/skills#sketch-to-motion",
    "description": "Your rough paper sketches turned into a polished app-promo animation: the sketch stays on the left, the finished motion graphic plays next to it, like the Kulhad chai reel."
  },
  {
    "category": "Animated videos",
    "title": "Blueprint explainer",
    "tag": "/blueprint-explainer",
    "url": "https://priyaanshai.vercel.app/skills#blueprint-explainer",
    "description": "A long YouTube explainer drawn like an engineering blueprint, like the Piramal Finance loan video: a blue grid sheet, white line drawings, and numbers that calculate live as you talk."
  },
  {
    "category": "Animated videos",
    "title": "“Maut ke baare mein sochte ho?” podcast cartoon",
    "tag": "/podcast-cartoon",
    "url": "https://priyaanshai.vercel.app/skills#podcast-cartoon",
    "description": "A famous podcast moment turned into a gag: the podcast clip plays, then an original cheeky cartoon kid pops in as a sticker and asks the big question, and you react, like the “maut ke baare mein sochte ho?” reel."
  },
  {
    "category": "Animated videos",
    "title": "Main Aur Tu ink-line lyric video",
    "tag": "/ink-line-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#ink-line-lyrics",
    "description": "A fast lyric video drawn as ONE glowing ink line that never breaks, like the Main Aur Tu reel: the line morphs into a new drawing on every key word, with the camera punching on every kick."
  },
  {
    "category": "Animated videos",
    "title": "Mirzapur Kaalin Bhaiya “chai piyoge?” comic meme",
    "tag": "/mirzapur-video",
    "url": "https://priyaanshai.vercel.app/skills#mirzapur-video",
    "description": "A web-series dialogue turned into a comic meme, like the Kaalin Bhaiya “chai piyoge?” reel: a bold comic portrait of the don, halftone backgrounds that change on every beat, and a POV caption."
  },
  {
    "category": "Animated videos",
    "title": "Casa Tupka (Honey Singh) party lyric video",
    "tag": "/party-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#party-lyrics",
    "description": "A loud party-anthem lyric video, like Honey Singh's Casa Tupka: gold and gem 3D lettering, red curtains and lavender smoke, confetti on every beat, and a cartoon of the singer in their signature look."
  },
  {
    "category": "Animated videos",
    "title": "One-punch anime fight",
    "tag": "/anime-fight",
    "url": "https://priyaanshai.vercel.app/skills#anime-fight",
    "description": "An anime fight gag in the one-punch style: a sleepy, unbothered hero ends a giant monster with a single punch, then turns the same punch on something relatable, like Monday morning."
  },
  {
    "category": "Animated videos",
    "title": "Boom Shaka rap music video",
    "tag": "/rap-video",
    "url": "https://priyaanshai.vercel.app/skills#rap-video",
    "description": "A full-energy cartoon rap video like Boom Shaka: the rapper drawn as a bold cartoon, BOOM bursts, speed lines and lyrics that slam in on every beat."
  },
  {
    "category": "Animated videos",
    "title": "Maruti (Dhanda Nyoliwala, Miki Malang) comic-book rap video",
    "tag": "/comic-rap-video",
    "url": "https://priyaanshai.vercel.app/skills#comic-rap-video",
    "description": "A loud desi rap video drawn as a moving comic book, like the Maruti video: bold cartoon rappers, a new scene for every line that shows the lyric literally, comic panels slamming in, POW and KRAAK bursts, and Hindi lyrics popping word by word in a cream comic caption box."
  },
  {
    "category": "Animated videos",
    "title": "Shiv aarti video",
    "tag": "/aarti-video",
    "url": "https://priyaanshai.vercel.app/skills#aarti-video",
    "description": "A devotional aarti video full of fire and light, like the Shiv aarti: glowing diyas, flames, a damru rhythm and the aarti lines in Devanagari."
  },
  {
    "category": "Animated videos",
    "title": "Shadow puppet story",
    "tag": "/shadow-puppet",
    "url": "https://priyaanshai.vercel.app/skills#shadow-puppet",
    "description": "A kids story told like tholu bommalata shadow puppets: black cut-out characters with pin joints moving against a glowing orange screen."
  },
  {
    "category": "Animated videos",
    "title": "Pyaasi Chidiya kids cartoon story",
    "tag": "/kids-story",
    "url": "https://priyaanshai.vercel.app/skills#kids-story",
    "description": "A bright 60-second kids story like Pyaasi Chidiya: soft rounded characters, a sunny world, Hindi speech bubbles and a little reacting companion in the corner."
  },
  {
    "category": "Animated videos",
    "title": "I Guess (KR$NA) neon synthwave lyrics",
    "tag": "/neon-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#neon-lyrics",
    "description": "A synthwave rap lyric video like KR$NA's “I Guess”: a neon grid, a big retro sun, a cartoon of the rapper in a varsity jacket and glowing Hindi lyrics."
  },
  {
    "category": "Animated videos",
    "title": "Jaadoo paper-cutout music video",
    "tag": "/paper-cutout",
    "url": "https://priyaanshai.vercel.app/skills#paper-cutout",
    "description": "A paper-cutout music video like Jaadoo: hand-cut paper characters, floating islands and lyric tags that pop on their words, moving in 15 fps stop-motion."
  },
  {
    "category": "Animated videos",
    "title": "Funny street interview",
    "tag": "/street-interview",
    "url": "https://priyaanshai.vercel.app/skills#street-interview",
    "description": "A funny street interview turned into a cartoon, like the bad day interview: the interviewee drawn as a flat cartoon, night-street background and big caption words on the punchlines."
  },
  {
    "category": "Animated videos",
    "title": "Bairan watercolour cutout love story",
    "tag": "/bairan-style",
    "url": "https://priyaanshai.vercel.app/skills#bairan-style",
    "description": "A romantic lyric video like the Bairan reel: watercolour-painted characters cut out like paper stickers, polaroids, a sunflower and a beating heart popping in, every move fast in and slowly settling."
  },
  {
    "category": "Animated videos",
    "title": "ISRO & Cyclone Arnab 3D explainer (Blender)",
    "tag": "/3d-explainer",
    "url": "https://priyaanshai.vercel.app/skills#3d-explainer",
    "description": "A 3D animated news explainer built in Blender, like the Professor of Claude ISRO and Cyclone Arnab reels: Claude builds every 3D shot in code (rockets on launch pads, a 3D India map with pins, a storm spiralling over the sea, Earth from space), cuts the camera on your words and pops the numbers in as you say them."
  },
  {
    "category": "Animated videos",
    "title": "Beat transition edit",
    "tag": "/beat-transition-edit",
    "url": "https://priyaanshai.vercel.app/skills#beat-transition-edit",
    "description": "The trending beat edit from the How to do this with Claude series (Ep 1): your dance or twirl video in smooth slow motion, cutting to your photos on every music hit with a quick zoom-blur dissolve and a warm film grade, copied from any reference reel."
  },
  {
    "category": "Animated videos",
    "title": "Where Are Ü Now scribble doodle edit",
    "tag": "/scribble-edit",
    "url": "https://priyaanshai.vercel.app/skills#scribble-edit",
    "description": "Your own clip covered in live marker doodles, like the Justin Bieber “Where Are Ü Now” video from How to do this with Claude (Ep 5): the wall behind you fills with hand-drawn stars, rockets, cats and lightning, crowns and shades stick to your face as you move, a neon line traces your body, and the whole look changes on every beat."
  },
  {
    "category": "Animated videos",
    "title": "Sketch doodle edit",
    "tag": "/sketch-doodle-edit",
    "url": "https://priyaanshai.vercel.app/skills#sketch-doodle-edit",
    "description": "One photo turned into the trending sketch doodle edit from How to do this with Claude (Ep 4): the people flicker between the real photo and a pencil sketch on the beat, white wind lines swoosh across the sky, a scribble outline draws around them and a handwritten line writes itself in."
  },
  {
    "category": "Animated videos",
    "title": "Crayon “One day / Day one” carousel",
    "tag": "/crayon-carousel",
    "url": "https://priyaanshai.vercel.app/skills#crayon-carousel",
    "description": "The trending crayon carousel from How to do this with Claude (Ep 3): every slide puts a crayon drawing of your photo on top, labelled “One day”, over the real photo labelled “Day one”, ready to post as an Instagram carousel."
  },
  {
    "category": "Animated videos",
    "title": "Beach flicker edit",
    "tag": "/flicker-edit",
    "url": "https://priyaanshai.vercel.app/skills#flicker-edit",
    "description": "The viral flicker edit from How to do this with Claude (Ep 6): two shots from the same tripod spot, one with the model and one of the empty beach, cut against each other about 8 times a second on the beat, so the model appears and vanishes into the sea, with a small zoom to her face every time she comes back."
  },
  {
    "category": "Animated videos",
    "title": "Shiv aarti painted beat edit",
    "tag": "/painted-beat-edit",
    "url": "https://priyaanshai.vercel.app/skills#painted-beat-edit",
    "description": "A viral footage edit remade with no footage at all, like the Shiv aarti reel from How to do this with Claude (Ep 2): Claude paints the images in code in an acrylic mural style and cuts between them on every half-beat with a slow zoom."
  },
  {
    "category": "Animated videos",
    "title": "Khwahish (MITRAZ) glow lyric video",
    "tag": "/glow-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#glow-lyrics",
    "description": "A dreamy lyric video like MITRAZ's Khwahish from Ye likho ye milega Part 7: flat vector scenes at purple dusk, silhouettes that tell the story (a boy alone on a bench, the girl he misses glowing inside a golden birdcage), soft bloom on every light, and the lyric line glowing in word by word."
  },
  {
    "category": "Animated videos",
    "title": "Safar (Bayaan) minimal lyric video",
    "tag": "/minimal-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#minimal-lyrics",
    "description": "A quiet, minimal lyric video like Bayaan's Safar from Ye likho ye milega Part 7: a flat horizon, a lone silhouette walking, wind drawn as sweeping streak lines, and a sky whose colour follows the mood of each line, with one small serif lyric line at the bottom."
  },
  {
    "category": "Animated videos",
    "title": "Phir Se Shuru (Ashu Shukla) watercolour lyric scroll",
    "tag": "/watercolor-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#watercolor-lyrics",
    "description": "A soft lyric video like Ashu Shukla's Phir Se Shuru from Ye likho ye milega Part 7: the camera pans right across warm paper while autumn watercolour scenes of one couple draw themselves in (ink lines first, then the wash blooms), leaves fall, and the lyric lines write on word by word."
  },
  {
    "category": "Animated videos",
    "title": "Kalyani Spotify + particle lyric video",
    "tag": "/spotify-particle-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#spotify-particle-lyrics",
    "description": "A 16:9 lyric video in four looks, like the Kalyani (ARJN × KDS × Fifty4 × Ronn ft. Shreya Ghoshal) video: a tilted Spotify lyrics card where every sung word lights up with glowing sparks, then the artists' photo turned into a monochrome particle portrait that morphs into a second photo while red-and-white lyrics pop on the right and dance on the beat, then gold motion-graphic lyrics with fast blur word changes for the singer's part, and a black-and-white rain-on-glass music player to end."
  },
  {
    "category": "Animated videos",
    "title": "Alfaaz (Hamza Malik) pink Spotify lyric video",
    "tag": "/pink-spotify-clip-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#pink-spotify-clip-lyrics",
    "description": "A poetic 16:9 lyric video like the Alfaaz (Hamza Malik × Zain Zohaib) video: a tilted pink Spotify lyrics card, then motion graphics that follow the meaning of each line (a rose that draws itself, letters cut out of the clip, a cinema letterbox, a dotted footstep path with the words along it, and a split screen for the last line), with my emotional clips playing softly behind the lyrics so both the video and the words stay readable."
  },
  {
    "category": "Animated videos",
    "title": "Dooron Dooron (Paresh Pahuja) night-glow lyric video",
    "tag": "/night-glow-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#night-glow-lyrics",
    "description": "A 16:9 lyric video that makes people feel the song, like the Dooron Dooron (Paresh Pahuja ft. Harleen Sethi) video: one night-blue look with glowing white light, emotional clips that follow the story of each line, an Instagram post that dives into the title, and lyrics that change style with the music (small tracked caps + one huge serif word for the key lines, simple bottom lines in between), ending with the last line turning to light."
  },
  {
    "category": "Animated videos",
    "title": "Vaaroon Forever (Mirzapur The Movie, Shreya Ghoshal) night-glow lyric video",
    "tag": "/vaaroon-forever-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#vaaroon-forever-lyrics",
    "description": "A soft 16:9 romantic lyric video like the Vaaroon Forever video: 12 AI scenes made in Muse, one per lyric line, each one showing what the line means (a glowing thread between two pairs of eyes, a heartbeat glowing under joined hands, strangers blurring past a still couple, lanterns of light leaving a window), all in one night-blue look with glowing white light. Every lyric sits in the empty space of its shot, an Instagram post dives into the song title over the moon in the music break, and the video opens and closes on an eye."
  },
  {
    "category": "Animated videos",
    "title": "Hola Amigo (KR$NA) red rap lyric video",
    "tag": "/red-rap-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#red-rap-lyrics",
    "description": "A fast rap lyric video in one red grade, like the Hola Amigo (KR$NA ft. Seedhe Maut) video: a red glass lyrics card that peels in like a page over a tilted wall of lyric words, then neon words standing on a rainy street with ripple reflections, then the rapper's photo turned into a monochrome particle portrait with stacked italic lyrics lighting up word by word, and a 3D tower of words where the camera eases to every new word, ending on a DAMN! slam."
  },
  {
    "category": "Animated videos",
    "title": "Long Way From Home (MC Square) dream village lyric video",
    "tag": "/dream-village-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#dream-village-lyrics",
    "description": "A soft 9:16 anime lyric video like the Long Way From Home (MC Square) video: a young man sits cross-legged under a lone tree on a hill with his eyes closed, and every lyric line opens a memory of his village (a neem branch, an empty cot, a mustard field, his mother at the chulha, an oil lamp in a wall niche, a wooden door, a glowing home window). The light moves from golden hour to dusk to stars as the song goes on. Soft dissolves between him and his memories, a warm memory glow and grain on the dream shots, and small Hindi lyrics that blur in word by word with one big key word."
  },
  {
    "category": "Animated videos",
    "title": "Tum Tak (A.R. Rahman) Banaras love lyric video",
    "tag": "/banaras-love-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#banaras-love-lyrics",
    "description": "A cute 9:16 lyric reel like the Tum Tak (A.R. Rahman, Javed Ali) video: eight soft Indian romantic illustrations of a Banarasi boy and girl (a kite across the rooftops, chai on the ghat steps, marigold garlands, an umbrella in the rain), each one slowly pushing in with light leaks. Lyrics sit small and minimal in the clean sky: a short roman line with one Devanagari key word that blurs in. On every “tum” it cuts between her and him, and the last lines become fast blue and red duotone word cuts over night and silhouette stock clips."
  },
  {
    "category": "Animated videos",
    "title": "Aarzu (Noor, Khan, Madhurxo) sunset anime lyric video",
    "tag": "/sunset-anime-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#sunset-anime-lyrics",
    "description": "A happy 16:9 love lyric video like the Aarzu (Noor, Khan, Madhurxo) video: modern anime film shots with luminous red and golden sunset skies (her hiding a smile behind a red dupatta, him smiling with his eyes closed on a rooftop, a wall of polaroids, shooting stars past a window, her arms open in a marigold field). The verse has soft cream lyrics that blur in, and the refrain switches to one word at a time, dead centre, over fast cuts of warm backlit clips graded red → gold → white."
  },
  {
    "category": "Animated videos",
    "title": "Rehbara (Abhijeet Srivastava) library love lyric video",
    "tag": "/library-love-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#library-love-lyrics",
    "description": "A soft 16:9 anime lyric video like the Rehbara (Abhijeet Srivastava) video: a boy and a girl in an old honey-lit library, eye contact through a gap in the shelf, a collision where the books fall, an awkward smile, then they walk away and each one looks back, but never at the same time. One painted frame per lyric line, slow camera drift, dust in the light, and handwritten lyrics that blur in word by word in the dark space above them."
  },
  {
    "category": "Animated videos",
    "title": "Finding Her (Kushagra) crayon rain lyric video",
    "tag": "/crayon-rain-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#crayon-rain-lyrics",
    "description": "A quiet, sad 16:9 lyric video like the Finding Her video: a minimal crayon world in slow rain, handwritten Hindi lyrics that write on word by word, a thought bubble that opens into her spring, lyrics lying on the wet road, a phone player whose lyrics fill word by word with sparkles, lightning in his room with glowing words on the wall, and a chat she never reads. Make the images and 2 clips with the Google Flow prompts, then run this skill to do the whole edit."
  },
  {
    "category": "Animated videos",
    "title": "Iss Tarah (Chaar Diwaari ft. Sonu Nigam) one-take forest lyric video",
    "tag": "/one-take-forest-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#one-take-forest-lyrics",
    "description": "A seamless 16:9 lyric video like the Iss Tarah video: Google Flow clips joined into one take with no visible cuts, Hinglish lines with big Hindi hero words sitting behind the characters in the forest, every word moving with its meaning, and a sad ending where she turns to gold particles. Make the clips with the Google Flow prompts, then run this skill to do the whole edit."
  },
  {
    "category": "Animated videos",
    "title": "Khat (Navjot Ahuja) living miniature painting lyric video",
    "tag": "/miniature-painting-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#miniature-painting-lyrics",
    "description": "A seamless 16:9 lyric video like the Khat video: an Indian miniature painting that comes alive, flowing from paper flowers to a diya, a pop-up blue house, her eye, a field of blue flowers and a flying letter with no visible cuts, and Hindi lyrics that move with their meaning. It includes the real Gemini image prompts and Google Flow video prompts."
  },
  {
    "category": "Animated videos",
    "title": "Ashke (Karan Aujla) gold particle + word tower lyric video",
    "tag": "/gold-tower-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#gold-tower-lyrics",
    "description": "A fast 16:9 rap lyric video in one gold-on-black look, like the Ashke (Karan Aujla) video: the rapper builds himself out of thousands of gold particles with lyrics on the side, then the camera swings and the same particles slide into a second photo on the other side (no cut). An Instagram post of the cover writes the line as its caption, a tilted lyrics card scrolls line by line, and the rap verse plays as three 3D word towers (a corner tower, words lying on a floor the camera flies over, and words wrapped around a turning column). It ends on a particle portrait with fast word-by-word lyrics under him. Every section melts into the next with a smooth zoom-blur crossfade."
  },
  {
    "category": "Animated videos",
    "title": "Filam (Duryodhan × Jaiveer) red filmy particle + word tower lyric video",
    "tag": "/filmy-red-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#filmy-red-lyrics",
    "description": "A fast 16:9 desi rap lyric video in one full-red, old-Bollywood-poster look, like the Filam (Duryodhan × Jaiveer) video: a filmy poster face builds itself out of thousands of particles over turning red sun rays with lyrics on the side, then the particles fly to the other side (no cut). In the music break a retro movie title card slams the song name in letter by letter while the colour poster rises and the screen shakes into the drop. On the drop a bright red Spotify lyrics view scrolls the chorus, the fast verses play as 3D word towers, the chorus comes back as a centred particle portrait with word-by-word lyrics, and the last line floods the screen in dark blood red. Every cut is a fast whip zoom with a red flash."
  },
  {
    "category": "Animated videos",
    "title": "Arz Kiya Hai (Anuv Jain) glass → neon lyric video",
    "tag": "/glass-to-neon-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#glass-to-neon-lyrics",
    "description": "An emotional 16:9 lyric video that keeps changing mood with the song, like the Arz Kiya Hai (Anuv Jain × Lost Stories) video: a red glass Apple-Music-style lyrics card over a wall of giant red words that cracks and shatters, then full-screen clips with the lyrics standing in the empty space (a starry red field with twinkling and shooting stars, a sunny hill, a man against the clouds), a key line cut out as giant letters with fire burning inside them, and a pink neon ending where lyrics fall in, splash and reflect in water while it rains."
  },
  {
    "category": "Animated videos",
    "title": "Choo Lo (The Local Train) breakup chat lyric video",
    "tag": "/breakup-chat-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#breakup-chat-lyrics",
    "description": "A 16:9 heartbreak lyric video like the Choo Lo (The Local Train) video: during the instrumental intro, a red glass music card plays out a breakup chat (your message, “Read”, typing dots, her reply), then turns into a karaoke lyrics card over a wall of giant red words, shatters into full-screen clips with the lyrics in the empty sky, burns the song title in fire inside giant cut-out letters, and ends in pink neon with rain and a falling star."
  },
  {
    "category": "Animated videos",
    "title": "Barsaat (Banjaare) Spider-Man phone chat lyric video",
    "tag": "/phone-chat-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#phone-chat-lyrics",
    "description": "An emotional 16:9 lyric video like the Barsaat (Banjaare) Spider-Man video: the singer's lyrics arrive as chat messages on the hero's phone while he reads them and never replies. Day sinks into night on the right line, the hero acts on a key line (mask on, then the jump), an eye on pure black sheds a tear that becomes the first raindrop, two lonely people are cross-cut at sunset, the title sits behind his head, he types I love you and deletes it, and it ends on the fall and the last embrace. Soft blur-in lyrics in a classic serif-like font, gold on the key word."
  },
  {
    "category": "Animated videos",
    "title": "Kaisey Jiyun (The Local Train) red sun lyric video",
    "tag": "/red-sun-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#red-sun-lyrics",
    "description": "A quiet, aching 16:9 lyric video like the Kaisey Jiyun video: crumpled indigo paper, a huge crimson disc in the sky, a bare black tree that loses one red leaf for every line, a lonely figure sitting under it, one small black line drawing inside the disc for each line, and red calligraphy lyrics that blur in word by word."
  },
  {
    "category": "Animated videos",
    "title": "Afsos (Anuv Jain, AP Dhillon) red silhouette lyric video",
    "tag": "/red-silhouette-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#red-silhouette-lyrics",
    "description": "A still, cinematic 16:9 lyric video like the Afsos video: flat orange-red silhouettes of a guitarist and a standing man on a charcoal-green film background, cutting between wide, medium and close shots on the beat, with one small serif lyric phrase in the centre and dry-brush strokes of light sweeping through."
  },
  {
    "category": "Animated videos",
    "title": "Aaoge Tum Kabhi (The Local Train) split-screen long-distance lyric video",
    "tag": "/split-screen-ldr-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#split-screen-ldr-lyrics",
    "description": "A 60 s 16:9 anime lyric video like the Aaoge Tum Kabhi video: a long-distance couple wakes up at the same second in a split screen (his side dull and grey, hers bright), she types and deletes and sends a cold \"Good morning\" that flies across the split onto his phone, the first line writes itself on his wall, their two legs walk as one pair, then two lives split apart and he walks alone through a whole year of seasons with big lyrics behind him, ending on a Spotify-style player. Make the images and clips with the Google Flow prompts, then run this skill to do the whole edit."
  },
  {
    "category": "Animated videos",
    "title": "Banjaara Mai Tera (Banjaare) storybook lyric reel",
    "tag": "/storybook-tower-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#storybook-tower-lyrics",
    "description": "A warm 9:16 Haryanvi love-story lyric reel like the Banjaara Mai Tera video: 12 hand-painted 90s storybook frames (a wandering banjara boy falls for a village girl at the mela and stays when his caravan leaves at sunrise), each with a slow camera push, soft dissolves and small fireflies, dust or embers, and the lyrics set as a big bold crimson Devanagari word tower in the clean sky of every frame, each word blurring in the moment it is sung. Make the frames with the Google Flow prompts, then run this skill to do the whole edit."
  },
  {
    "category": "Animated videos",
    "title": "Akhiyaan (MITRAZ) night city handwritten lyrics",
    "tag": "/night-city-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#night-city-lyrics",
    "description": "A dreamy 16:9 lyric video like MITRAZ's Akhiyaan from Ye likho ye milega: an opening drawn eye with the song title, two eyes looking at each other under the moon, two silhouettes walking on a purple hill, gold handwritten lyrics that write themselves along a glowing line through a night city of lit windows, and a pink bokeh sunset where the two silhouettes finally meet."
  },
  {
    "category": "Animated videos",
    "title": "Parvah Nahi anime clips + meaning doodles",
    "tag": "/anime-doodle-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#anime-doodle-lyrics",
    "description": "A moody 16:9 lyric video like Eden's Echo's Parvah Nahi from Ye likho ye milega: your anime clips graded deep navy, every cut blooming from line-art into colour, white marker doodles that add the hidden meaning of each line (cupped hands under a comet, a question mark that turns into a heart, a stitched heart that heals, a red thread between two hands), and lyrics drawn as outlines that trace themselves and then fill."
  },
  {
    "category": "Animated videos",
    "title": "Tumhare Aane Se (Ashu Shukla) minimal love lyrics",
    "tag": "/minimal-love-lyrics",
    "url": "https://priyaanshai.vercel.app/skills#minimal-love-lyrics",
    "description": "A calm, minimal 16:9 lyric video like Ashu Shukla's Tumhare Aane Se from Ye likho ye milega: a dark maroon page with soft grain, every line set as stacked type (a small white script row, one big coral serif word, a small row below) and a tiny white line icon that draws itself beside the words (a door that opens, a sun, hearts, a paper plane flying a dotted path, a clock)."
  },
  {
    "category": "Animated videos",
    "title": "Ranveer × Honey Singh “manzil kya hai?” comic",
    "tag": "/maut-ke-bare-mai-sochte-ho",
    "url": "https://priyaanshai.vercel.app/skills#maut-ke-bare-mai-sochte-ho",
    "description": "A podcast moment retold as a comic page, like the Ranveer × Honey Singh “manzil kya hai? ”¦ Death.” clip from Ye likho ye milega Part 8: the host's big question in a speech bubble, a long silent beat, then DEATH. slams in on black with a skull and the guest gulps in an inset panel."
  },
  {
    "category": "Animated videos",
    "title": "Drishyam 3 “madira peekar so gaye” comic",
    "tag": "/madira-peekar-soo-gaye",
    "url": "https://priyaanshai.vercel.app/skills#madira-peekar-soo-gaye",
    "description": "A famous movie dialogue turned into a comic-book scene, like the Drishyam 3 “madira peekar so gaye” clip from Ye likho ye milega Part 8: one character delivers the line in a speech bubble word by word, then the other explodes in close-up with speed lines and a colour flash."
  },
  {
    "category": "Animated videos",
    "title": "Baba Pusho class comic",
    "tag": "/baba-pusho",
    "url": "https://priyaanshai.vercel.app/skills#baba-pusho",
    "description": "A Puneet Superstar “Baba Pusho” clip as a cartoon class, like Ye likho ye milega Part 8: Pusho preaches from his desk under a big Om, his fixed class of students reacts, and every Hindi line gets a caption plus a scene of its own."
  },
  {
    "category": "Animated videos",
    "title": "IShowSpeed “woof woof” live-stream comic",
    "tag": "/woof-woof",
    "url": "https://priyaanshai.vercel.app/skills#woof-woof",
    "description": "A streamer's live moment as a cartoon, like the IShowSpeed “woof woof” clip from Ye likho ye milega Part 8: he stares into the camera, then barks on every beat while WOOF! bursts fly, the live chat floods with woofs and the viewer count shoots up."
  },
  {
    "category": "Reel formats",
    "title": "Personal short-form reel",
    "tag": "/personal-short-form-reels",
    "url": "https://priyaanshai.vercel.app/skills#personal-short-form-reels",
    "description": "A fast personal reel with my own B-roll and word-by-word captions."
  },
  {
    "category": "Reel formats",
    "title": "Personal B-roll library",
    "tag": "/personal-broll-library",
    "url": "https://priyaanshai.vercel.app/skills#personal-broll-library",
    "description": "Search my own B-roll folder in plain English (\"me walking at night\") and return the best matching clips."
  },
  {
    "category": "Reel formats",
    "title": "Depth UI reel",
    "tag": "/depth-ui-reel",
    "url": "https://priyaanshai.vercel.app/skills#depth-ui-reel",
    "description": "Floating app interfaces that sit behind my head, with my body cut out in front of them."
  },
  {
    "category": "Reel formats",
    "title": "YouTube clips",
    "tag": "/youtube-clips",
    "url": "https://priyaanshai.vercel.app/skills#youtube-clips",
    "description": "Find the best moments in a long YouTube video and turn each into a vertical clip."
  },
  {
    "category": "Reel formats",
    "title": "Educational YouTube editor",
    "tag": "/educational-youtube-editor",
    "url": "https://priyaanshai.vercel.app/skills#educational-youtube-editor",
    "description": "Turn a long lesson recording into a clean, chaptered YouTube edit."
  },
  {
    "category": "Reel formats",
    "title": "Ranking / tier list",
    "tag": "/ranking-format",
    "url": "https://priyaanshai.vercel.app/skills#ranking-format",
    "description": "A tier-list reel: items ranked one by one, S to F."
  },
  {
    "category": "Reel formats",
    "title": "Business short-form reel",
    "tag": "/business-short-form-reels",
    "url": "https://priyaanshai.vercel.app/skills#business-short-form-reels",
    "description": "A reel for business topics, with docs, decks and screen recordings as B-roll."
  },
  {
    "category": "Motion effects",
    "title": "Match cut",
    "tag": "/match-cut",
    "url": "https://priyaanshai.vercel.app/skills#match-cut",
    "description": "The same word on a new page, landing in exactly the same spot on screen."
  },
  {
    "category": "Motion effects",
    "title": "Shutter stack",
    "tag": "/shutter-stack",
    "url": "https://priyaanshai.vercel.app/skills#shutter-stack",
    "description": "Photo cards that drop in on a camera flash, stacking up."
  },
  {
    "category": "Motion effects",
    "title": "LED matrix text",
    "tag": "/led-matrix-text",
    "url": "https://priyaanshai.vercel.app/skills#led-matrix-text",
    "description": "Big dot-matrix words, one per beat, like a stadium screen."
  },
  {
    "category": "Motion effects",
    "title": "Glass stat card",
    "tag": "/glass-stat-card",
    "url": "https://priyaanshai.vercel.app/skills#glass-stat-card",
    "description": "A frosted-glass card with a number that counts up live."
  },
  {
    "category": "Motion effects",
    "title": "Particle chart",
    "tag": "/particle-chart",
    "url": "https://priyaanshai.vercel.app/skills#particle-chart",
    "description": "Particles pour down and pile up into a bar chart."
  },
  {
    "category": "Motion effects",
    "title": "Particle text",
    "tag": "/particle-text",
    "url": "https://priyaanshai.vercel.app/skills#particle-text",
    "description": "Words built out of falling dots that assemble on the beat."
  },
  {
    "category": "Motion effects",
    "title": "Price-tag zoom",
    "tag": "/price-tag-zoom",
    "url": "https://priyaanshai.vercel.app/skills#price-tag-zoom",
    "description": "A slow push-in on a product with a floating price tag."
  },
  {
    "category": "Edit styles",
    "title": "Podcast reel edit",
    "tag": "/podcast-reel-edit",
    "url": "https://priyaanshai.vercel.app/skills#podcast-reel-edit",
    "description": "Tight cuts, a clean headline and punch-ins, podcast-clip style."
  },
  {
    "category": "Edit styles",
    "title": "Dark red timeline",
    "tag": "/dark-red-timeline-motion-graphics",
    "url": "https://priyaanshai.vercel.app/skills#dark-red-timeline-motion-graphics",
    "description": "A dark red grade, a blinking REC tag and an animated timeline."
  },
  {
    "category": "Edit styles",
    "title": "Instagram UI (Hinglish)",
    "tag": "/instagram-ui-hinglish",
    "url": "https://priyaanshai.vercel.app/skills#instagram-ui-hinglish",
    "description": "Instagram profile grids behind me, with tick-mark chips for each point."
  },
  {
    "category": "Edit styles",
    "title": "Hindi pastel reel",
    "tag": "/hindi-pastel-reel-edit",
    "url": "https://priyaanshai.vercel.app/skills#hindi-pastel-reel-edit",
    "description": "A soft pastel set with one giant word behind my head."
  },
  {
    "category": "Edit styles",
    "title": "Kinetic talking head",
    "tag": "/kinetic-talking-head-edit",
    "url": "https://priyaanshai.vercel.app/skills#kinetic-talking-head-edit",
    "description": "A cream panel with green highlight typography that moves with my words."
  },
  {
    "category": "Edit styles",
    "title": "Red kinetic collage",
    "tag": "/red-kinetic-collage-edit",
    "url": "https://priyaanshai.vercel.app/skills#red-kinetic-collage-edit",
    "description": "Black-and-white footage with one glowing red word and collage-style type."
  },
  {
    "category": "Edit styles",
    "title": "iPhone style",
    "tag": "/iphone-style-by-aansh",
    "url": "https://priyaanshai.vercel.app/skills#iphone-style-by-aansh",
    "description": "Frosted iOS widgets and notifications floating over my footage."
  },
  {
    "category": "Looks",
    "title": "RGB glitch live",
    "tag": "/rgb-glitch-live",
    "url": "https://priyaanshai.vercel.app/skills#rgb-glitch-live",
    "description": "Split colour channels, torn slices and a live news chyron."
  },
  {
    "category": "Looks",
    "title": "Magazine cover",
    "tag": "/magazine-cover",
    "url": "https://priyaanshai.vercel.app/skills#magazine-cover",
    "description": "A magazine masthead behind my head, with cover lines around me."
  },
  {
    "category": "Looks",
    "title": "Comic halftone",
    "tag": "/comic-halftone",
    "url": "https://priyaanshai.vercel.app/skills#comic-halftone",
    "description": "Halftone dots, a comic panel border, speech bubbles and POW words."
  },
  {
    "category": "Looks",
    "title": "Breaking news",
    "tag": "/breaking-news",
    "url": "https://priyaanshai.vercel.app/skills#breaking-news",
    "description": "A TV-news lower third, a scrolling ticker and a channel bug."
  },
  {
    "category": "Looks",
    "title": "Neon outline",
    "tag": "/neon-outline",
    "url": "https://priyaanshai.vercel.app/skills#neon-outline",
    "description": "A glowing neon outline around me, with neon words."
  },
  {
    "category": "Looks",
    "title": "Cinema scope",
    "tag": "/cinema-scope",
    "url": "https://priyaanshai.vercel.app/skills#cinema-scope",
    "description": "2.39:1 film bars, film grain and a title card."
  },
  {
    "category": "Looks",
    "title": "Triptych timecode",
    "tag": "/triptych-timecode",
    "url": "https://priyaanshai.vercel.app/skills#triptych-timecode",
    "description": "Reverse engineer any viral video: reads all six layers (Audio, Cuts, Footage, Colour, Text, Motion) and writes them down as a reusable recipe."
  }
];

export const GEMINI_PHOTO_PROMPTS = [
  {
    "id": "01",
    "title": "Golden hour motion blur",
    "url": "https://priyaanshai.vercel.app/gemini#dusk",
    "description": "Sunset on the dunes, body turned away, face looking back at the camera, a slow-shutter ghost trail behind you. Warm orange light, blue sky, film grain.",
    "json": "{\n  \"task\": \"Edit my uploaded photo into a cinematic film portrait\",\n  \"identity\": {\n    \"source\": \"the person in the photo I uploaded\",\n    \"rule\": \"Use ONLY the uploaded person as the subject. Keep their face 100% identical: same face shape, eyes, eyebrows, nose, lips, jawline, skin tone, beard/stubble and hairline. Same age. Do not beautify, slim, smooth or change the face in any way. Keep their own hair, only restyle it as written below.\"\n  },\n  \"scene\": {\n    \"location\": \"open sand dunes / empty beach at golden hour, nothing else in frame\",\n    \"time\": \"last 10 minutes before sunset\",\n    \"background\": \"soft out-of-focus sand in warm orange and amber, sky above in a clean gradient from dusty teal-blue at the top to peach near the horizon\"\n  },\n  \"pose\": {\n    \"body\": \"standing, body turned three-quarters away to the left of frame, shoulders relaxed\",\n    \"head\": \"turned back over the shoulder toward the camera\",\n    \"expression\": \"calm, serious, intense eye contact, lips closed, no smile\"\n  },\n  \"outfit\": \"dark charcoal ribbed knit turtleneck sweater, plain, no logos\",\n  \"hair\": \"slightly messy, windswept, a few strands falling on the forehead\",\n  \"lighting\": {\n    \"key\": \"low warm golden sunlight from the right, lighting one side of the face\",\n    \"shadow\": \"the other side of the face falls into soft shadow\",\n    \"rim\": \"warm golden rim light on hair and shoulder edge\"\n  },\n  \"camera\": {\n    \"style\": \"35mm analog film photo, slow shutter speed with a slight handheld pan\",\n    \"effect\": \"strong in-camera motion blur: a soft ghost / double-exposure trail of the body smeared to the left, the face stays mostly sharp, the eyes are sharp\",\n    \"framing\": \"medium shot from mid-thigh up, subject slightly right of centre, lots of empty space\",\n    \"lens\": \"50mm, f/2, shallow depth of field\"\n  },\n  \"color_grade\": \"Kodak Portra 400 look, warm orange highlights, teal-blue sky, lifted blacks, soft contrast, visible fine film grain\",\n  \"aspect_ratio\": \"4:5 portrait\",\n  \"avoid\": \"changing my face, smiling, sharp crisp digital look, extra people, text, watermark, extra fingers, plastic skin\"\n}"
  },
  {
    "id": "02",
    "title": "Glowing halo studio portrait",
    "url": "https://priyaanshai.vercel.app/gemini#halo",
    "description": "A big glowing cream circle behind your head on a deep red wall. Low angle, chin up, wool overcoat. Clean editorial studio photo.",
    "json": "{\n  \"task\": \"Edit my uploaded photo into an editorial studio portrait\",\n  \"identity\": {\n    \"source\": \"the person in the photo I uploaded\",\n    \"rule\": \"Use ONLY the uploaded person as the subject. Keep their face 100% identical: same face shape, eyes, eyebrows, nose, lips, jawline, skin tone, beard/stubble and hairline. Same age. Do not beautify, slim, smooth or change the face in any way. Keep their own hair, only restyle it as written below.\"\n  },\n  \"scene\": {\n    \"background\": \"seamless deep crimson / maroon studio wall with a dark vignette toward the edges\",\n    \"halo\": \"a huge, perfectly round, evenly glowing warm cream-yellow light disc directly behind the head, like a sun or halo, its edge soft but clearly circular, the head sits in the upper middle of the circle\"\n  },\n  \"pose\": {\n    \"body\": \"standing, shoulders turned slightly to the left, upper body fills the bottom of the frame\",\n    \"head\": \"chin raised a little, head tilted slightly back, face turned three-quarters toward the camera\",\n    \"expression\": \"confident, calm, half-closed eyes looking down at the camera, mouth closed, no smile\"\n  },\n  \"outfit\": \"charcoal grey textured wool overcoat with wide notch lapels over a plain black crew-neck t-shirt\",\n  \"hair\": \"short, neat, natural\",\n  \"lighting\": {\n    \"key\": \"soft warm key light from the front left, gentle shadows under the cheekbones and jaw\",\n    \"rim\": \"the glowing disc gives a warm rim light on the hair, ears and coat shoulders\",\n    \"mood\": \"moody, premium, high contrast but natural skin\"\n  },\n  \"camera\": {\n    \"angle\": \"low angle, camera slightly below chest height looking up\",\n    \"framing\": \"head and shoulders to mid-chest, centred\",\n    \"lens\": \"85mm portrait lens, f/2.8, sharp focus on the eyes\",\n    \"quality\": \"high-end fashion magazine photo, ultra detailed skin texture and fabric texture\"\n  },\n  \"color_grade\": \"rich deep reds, warm cream glow, clean blacks, natural skin tones\",\n  \"aspect_ratio\": \"4:5 portrait\",\n  \"avoid\": \"changing my face, smiling, cartoon look, flat lighting, a broken or oval circle, extra people, text, watermark\"\n}"
  },
  {
    "id": "03",
    "title": "Blue hour beach triptych",
    "url": "https://priyaanshai.vercel.app/gemini#shore",
    "description": "Three stacked film frames on an empty beach at blue hour: from behind facing the sea, looking down at white roses, then a close-up looking at you. White linen shirt, moody teal grade.",
    "json": "{\n  \"task\": \"Make ONE vertical image made of 3 stacked horizontal film frames (a triptych) of the person in my uploaded photo\",\n  \"identity\": {\n    \"source\": \"the person in the photo I uploaded\",\n    \"rule\": \"Use ONLY the uploaded person as the subject. Keep their face 100% identical: same face shape, eyes, eyebrows, nose, lips, jawline, skin tone, beard/stubble and hairline. Same age. Do not beautify, slim, smooth or change the face in any way. Keep their own hair, only restyle it as written below.\"\n  },\n  \"layout\": {\n    \"format\": \"3 equal horizontal panels stacked top to bottom in one 9:16 vertical image, separated by thin white lines\",\n    \"consistency\": \"same person, same outfit, same beach, same light and same colour grade in all 3 panels\"\n  },\n  \"scene\": {\n    \"location\": \"empty, wide, cold beach at blue hour, grey-blue sea with soft white waves, wet sand\",\n    \"weather\": \"overcast, misty, soft diffused light, no sun\"\n  },\n  \"outfit\": \"loose white linen button-up shirt, open collar, sleeves slightly rolled\",\n  \"hair\": \"thick, slightly messy, wind blown, natural\",\n  \"panels\": [\n    {\n      \"position\": \"top\",\n      \"shot\": \"medium shot from behind, the person stands facing the sea, back to the camera, looking at the horizon, head slightly turned to the left\"\n    },\n    {\n      \"position\": \"middle\",\n      \"shot\": \"medium close shot, the person holds a bouquet of white roses at chest height and looks down at the flowers, eyes lowered, sad and calm\"\n    },\n    {\n      \"position\": \"bottom\",\n      \"shot\": \"close-up of the face, looking straight into the camera, serious, quiet, emotional eyes, sea blurred behind\"\n    }\n  ],\n  \"camera\": {\n    \"style\": \"cinematic 35mm film stills, like frames from an indie movie\",\n    \"lens\": \"50mm, f/1.8, shallow depth of field, soft background\"\n  },\n  \"color_grade\": \"desaturated cold teal-blue tones, muted whites, soft low contrast, lifted shadows, fine film grain, melancholic mood\",\n  \"aspect_ratio\": \"9:16 vertical\",\n  \"avoid\": \"changing my face, different faces in different panels, smiling, warm or sunny light, extra people, text, watermark, extra fingers\"\n}"
  },
  {
    "id": "04",
    "title": "Spotlight with a red rose",
    "url": "https://priyaanshai.vercel.app/gemini#rose",
    "description": "A soft round spotlight on a warm beige wall, a single red rose held at the chest, looking away over the shoulder. All black outfit, warm moody studio light.",
    "json": "{\n  \"task\": \"Edit my uploaded photo into a moody spotlight studio portrait\",\n  \"identity\": {\n    \"source\": \"the person in the photo I uploaded\",\n    \"rule\": \"Use ONLY the uploaded person as the subject. Keep their face 100% identical: same face shape, eyes, eyebrows, nose, lips, jawline, skin tone, beard/stubble and hairline. Same age. Do not beautify, slim, smooth or change the face in any way. Keep their own hair, only restyle it as written below.\"\n  },\n  \"scene\": {\n    \"background\": \"plain warm beige / taupe studio wall, slightly textured\",\n    \"spotlight\": \"one large, soft-edged round spotlight on the wall behind the person, like a theatre spot, the head and shoulders sit inside the circle, the rest of the wall falls off into warm shadow\",\n    \"shadow\": \"the person's soft shadow falls on the wall to one side\"\n  },\n  \"pose\": {\n    \"body\": \"standing, shoulders turned slightly, holding a single long-stem red rose upright at chest height with both hands\",\n    \"head\": \"turned three-quarters away, looking off to the side, past the camera\",\n    \"expression\": \"soft, dreamy, calm, lips closed or slightly parted, no smile\"\n  },\n  \"outfit\": \"all black: an elegant black off-shoulder long-sleeve top for a woman, or a fitted black shirt with the collar open for a man\",\n  \"hair\": \"natural and loose; long hair falls over one shoulder, short hair slightly messy\",\n  \"prop\": \"one fresh deep red rose with a green stem and two leaves, the only strong colour in the frame\",\n  \"lighting\": {\n    \"key\": \"warm spotlight from the front, slightly above, soft glow on the face and shoulders\",\n    \"mood\": \"low key, warm, intimate, soft shadows, glowing skin\"\n  },\n  \"camera\": {\n    \"framing\": \"waist up, subject centred inside the circle of light, some empty wall above the head\",\n    \"lens\": \"85mm portrait lens, f/2, sharp focus on the eyes\",\n    \"quality\": \"high-end editorial photo, real skin texture, fine film grain\"\n  },\n  \"color_grade\": \"warm beige and brown tones, deep blacks, the rose a rich red\",\n  \"aspect_ratio\": \"9:16 vertical\",\n  \"avoid\": \"changing my face, smiling, a hard-edged or oval spotlight, extra flowers, cartoon look, extra people, text, watermark, extra fingers\"\n}"
  },
  {
    "id": "05",
    "title": "Pink sunset window projection",
    "url": "https://priyaanshai.vercel.app/gemini#window",
    "description": "A pink sunset sky with a thin crescent moon projected on the wall in a rounded airplane-window shape, holding baby's breath flowers, looking back over the shoulder in a soft pink knit.",
    "json": "{\n  \"task\": \"Edit my uploaded photo into a dreamy pastel portrait\",\n  \"identity\": {\n    \"source\": \"the person in the photo I uploaded\",\n    \"rule\": \"Use ONLY the uploaded person as the subject. Keep their face 100% identical: same face shape, eyes, eyebrows, nose, lips, jawline, skin tone, beard/stubble and hairline. Same age. Do not beautify, slim, smooth or change the face in any way. Keep their own hair, only restyle it as written below.\"\n  },\n  \"scene\": {\n    \"background\": \"a plain soft grey wall\",\n    \"projection\": \"a large rounded-rectangle airplane-window shape projected on the wall behind the person, glowing with a pink and peach sunset sky, soft clouds and a thin crescent moon near the top, a warm pink rim around the window edge\",\n    \"shadow\": \"the person's soft shadow falls across the projected sky to one side\"\n  },\n  \"pose\": {\n    \"body\": \"body turned away to the side, upper body in frame\",\n    \"head\": \"looking back over the shoulder straight into the camera\",\n    \"hands\": \"one hand raises a small bunch of white baby's breath flowers near the face\",\n    \"expression\": \"soft, calm, confident, lips closed, no smile\"\n  },\n  \"outfit\": \"a soft blush-pink chunky knit sweater; off the shoulder for a woman, a crew-neck sweater for a man\",\n  \"hair\": \"natural; long hair in loose waves with a pink claw clip, short hair soft and slightly messy\",\n  \"lighting\": {\n    \"key\": \"warm pink-peach light from the projection, glowing on the cheek and shoulder\",\n    \"mood\": \"dreamy, golden hour, soft, romantic\"\n  },\n  \"camera\": {\n    \"framing\": \"waist up, face in the upper third, inside the window shape\",\n    \"lens\": \"85mm portrait lens, f/2, sharp focus on the eyes\",\n    \"quality\": \"high-end editorial photo, real skin texture, soft glow\"\n  },\n  \"color_grade\": \"pastel pink, peach and soft lavender, gentle contrast\",\n  \"aspect_ratio\": \"4:5 portrait\",\n  \"avoid\": \"changing my face, smiling, a square window, harsh light, cartoon look, extra people, text, watermark, extra fingers\"\n}"
  },
  {
    "id": "06",
    "title": "Hanging Edison bulbs",
    "url": "https://priyaanshai.vercel.app/gemini#bulbs",
    "description": "A dark room full of hanging vintage Edison bulbs at different heights, one bulb held in your hands, rainbow prism flecks floating in the air. Cream knit sweater, warm golden glow.",
    "json": "{\n  \"task\": \"Edit my uploaded photo into a warm moody studio portrait\",\n  \"identity\": {\n    \"source\": \"the person in the photo I uploaded\",\n    \"rule\": \"Use ONLY the uploaded person as the subject. Keep their face 100% identical: same face shape, eyes, eyebrows, nose, lips, jawline, skin tone, beard/stubble and hairline. Same age. Do not beautify, slim, smooth or change the face in any way. Keep their own hair, only restyle it as written below.\"\n  },\n  \"scene\": {\n    \"background\": \"a dark warm-brown studio, almost black at the edges\",\n    \"lights\": \"15 to 20 vintage Edison filament bulbs hanging on long black cords at different heights all around the person, some close and big in the foreground, some small and far, all glowing warm amber\",\n    \"effect\": \"small soft rainbow prism light flecks scattered through the air and on the background\"\n  },\n  \"pose\": {\n    \"body\": \"standing three-quarters to the camera, gently holding one glowing bulb with both hands at chest height\",\n    \"head\": \"turned toward the camera, chin slightly down\",\n    \"expression\": \"calm, confident, soft gaze into the camera, lips closed, no smile\"\n  },\n  \"outfit\": \"an oversized cream chunky knit turtleneck sweater; with a beige pleated mini skirt for a woman, beige trousers for a man\",\n  \"hair\": \"natural; long hair loose over the shoulders, short hair soft and slightly messy\",\n  \"lighting\": {\n    \"key\": \"warm glow from the bulbs, strongest from the bulb in the hands, lighting the face from below and the side\",\n    \"mood\": \"cosy, magical, golden, high contrast with deep shadows\"\n  },\n  \"camera\": {\n    \"framing\": \"knees up, person centred, bulbs framing the edges\",\n    \"lens\": \"50mm, f/1.8, soft bokeh on the far bulbs, sharp focus on the eyes\",\n    \"quality\": \"high-end editorial photo, real skin texture, fine film grain\"\n  },\n  \"color_grade\": \"warm amber and golden brown, deep blacks, small rainbow accents\",\n  \"aspect_ratio\": \"4:5 portrait\",\n  \"avoid\": \"changing my face, smiling, modern LED bulbs, cold light, cartoon look, extra people, text, watermark, extra fingers\"\n}"
  }
];
