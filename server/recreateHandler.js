const MAX_BODY_BYTES = 15 * 1024 * 1024; // 15 MB hard cap
const MAX_PROMPT_LENGTH = 1000;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 60;

const rateBuckets = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value, maxLen = MAX_PROMPT_LENGTH) {
  if (typeof value !== 'string') return '';
  let out = '';
  for (let i = 0; i < value.length && out.length < maxLen; i += 1) {
    const code = value.charCodeAt(i);
    if ((code >= 32 && code !== 127) || code === 9 || code === 10 || code === 13) {
      out += value[i];
    }
  }
  return out.trim();
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function buildPhotoPromptOptions({ referenceAnalysis, styleControls, customPrompt }) {
  const visual = referenceAnalysis?.visualProfile;
  const paletteText = Array.isArray(referenceAnalysis?.colorProfile?.palette)
    ? referenceAnalysis.colorProfile.palette.slice(0, 6).map((c) => sanitizeText(c, 16)).join(', ')
    : '';
  const colorName = sanitizeText(referenceAnalysis?.colorProfile?.name, 80) || 'reference color grade';
  const framing = sanitizeText(
    visual?.aspectLabel || referenceAnalysis?.motionProfile?.cameraMove,
    80,
  ) || 'portrait framing';
  const lightingInfo = visual
    ? `${sanitizeText(visual.lightingKey, 40)}, ${sanitizeText(visual.contrastLabel, 40)}, ${sanitizeText(visual.temperature, 40)} tones, palette (${paletteText})`
    : `${colorName}${paletteText ? `, palette (${paletteText})` : ''}`;
  const finishInfo =
    styleControls?.artStyle && referenceAnalysis?.artStyle
      ? `${sanitizeText(referenceAnalysis.artStyle.label, 60)} (${sanitizeText(referenceAnalysis.artStyle.badge, 60)})`
      : 'natural filmic finish';
  const cleanCustom = sanitizeText(customPrompt);
  const extra = cleanCustom ? ` Additional instructions: ${cleanCustom}.` : '';

  const promptOptions = [
    {
      id: 'exact',
      label: 'Exact Match',
      badge: 'Same-to-Same',
      description: 'Closely mirrors Image 1 pose, outfit, background, and lighting with Image 2.',
      prompt: `Recreate the exact scene, pose, outfit, background, and composition of Image 1 (Reference), replacing the person/subject with the exact person from Image 2 (User Subject) while preserving their facial identity and features. Match the reference lighting and color: ${lightingInfo}. Framing: ${framing}, shallow depth of field, matching lens perspective.${extra}`,
    },
    {
      id: 'upgraded',
      label: 'Upgraded Style',
      badge: 'Cinematic Pro',
      description: 'Elevates the reference with richer dynamic range, rim lighting, and 35mm texture.',
      prompt: `Create an upgraded, cinema-grade recreation of Image 1 featuring the exact subject from Image 2 with preserved facial identity. Keep the core pose and mood of Image 1, enhanced with dramatic sculpted key light, subtle rim lighting, deeper shadow roll-off, refined ${lightingInfo}, and ${finishInfo}. Shot on 85mm prime lens, ${framing}, subtle 35mm film grain, magazine-level color grading, ultra-sharp detail.${extra}`,
    },
    {
      id: 'creative',
      label: 'Creative Twist',
      badge: 'Bold Reimagine',
      description: 'Reimagines the reference vibe with dramatic atmosphere and moody reflections.',
      prompt: `Reimagine Image 1’s composition with the exact subject from Image 2 in a bold, atmospheric twist: keep the pose and framing (${framing}), shift the environment to a dramatic golden-hour or moody twilight setting with soft volumetric haze, cinematic backlight, glowing bokeh, and rich contrast inspired by palette (${paletteText || 'deep shadows and warm highlights'}). Editorial storytelling, high visual drama, natural skin tones.${extra}`,
    },
    {
      id: 'minimal',
      label: 'Clean Editorial',
      badge: 'Minimalist',
      description: 'Strips distractions into a crisp, high-fashion studio portrait look.',
      prompt: `Minimalist high-fashion editorial adaptation of Image 1 featuring the exact subject from Image 2. Keep the signature pose and silhouette while placing them against a clean, softly textured studio backdrop with diffused softbox lighting, balanced tonal range inspired by ${colorName}, ${framing}, crisp sharp focus on eyes, timeless luxury lookbook aesthetic.${extra}`,
    },
  ];

  return {
    mode: 'local-prompt',
    mediaKind: 'photo',
    model: 'MimicAI Photo Prompt Analyzer',
    prompt: promptOptions[0].prompt,
    promptOptions,
    negativePrompt:
      'blurry, distorted face, altered identity, extra limbs, overexposed highlights, watermark, low resolution',
  };
}

function buildVideoPromptOptions({ referenceAnalysis, styleControls, videoType, customPrompt }) {
  const visual = referenceAnalysis?.visualProfile;
  const paletteText = Array.isArray(referenceAnalysis?.colorProfile?.palette)
    ? referenceAnalysis.colorProfile.palette.slice(0, 6).map((c) => sanitizeText(c, 16)).join(', ')
    : '#09090b, #06b6d4, #8b5cf6';
  const aspect = sanitizeText(visual?.aspectLabel, 40) || 'Vertical 9:16';
  const resText = aspect.includes('16:9')
    ? '1920x1080 (16:9)'
    : aspect.includes('4:5')
      ? '1080x1350 (4:5)'
      : aspect.includes('1:1')
        ? '1080x1080 (1:1)'
        : '1080x1920 (9:16)';
  const duration = sanitizeText(referenceAnalysis?.durationLabel, 16) || '0:15';
  const bpm = Number.isFinite(Number(referenceAnalysis?.pacingProfile?.bpm))
    ? Math.min(240, Math.max(40, Number(referenceAnalysis.pacingProfile.bpm)))
    : 118;
  const cutInterval = Number.isFinite(Number(referenceAnalysis?.pacingProfile?.cutIntervalSec))
    ? Math.min(30, Math.max(0.2, Number(referenceAnalysis.pacingProfile.cutIntervalSec)))
    : 1.5;
  const lightingInfo = visual
    ? `${sanitizeText(visual.lightingKey, 40)}, ${sanitizeText(visual.contrastLabel, 40)}, ${sanitizeText(visual.temperature, 40)} tones`
    : sanitizeText(referenceAnalysis?.colorProfile?.name, 80) || 'Cinematic balanced contrast';
  const cleanType = sanitizeText(videoType, 50);
  const resolvedType =
    cleanType && cleanType !== 'Auto-Detect'
      ? cleanType
      : sanitizeText(referenceAnalysis?.detectedVideoType, 60)
        ? sanitizeText(referenceAnalysis.detectedVideoType, 60)
        : referenceAnalysis?.platform === 'instagram' || referenceAnalysis?.platform === 'tiktok'
          ? 'Viral Reel / Short'
          : aspect.includes('16:9')
            ? 'Cinematic Edit / B-Roll'
            : 'Viral Reel / Short';

  const keyframes = Array.isArray(referenceAnalysis?.keyframes)
    ? referenceAnalysis.keyframes.slice(0, 6)
    : [];
  const timelineBlock = keyframes.length
    ? keyframes
        .map(
          (kf, idx) =>
            `- Shot ${Number(kf.index) || idx + 1} (${sanitizeText(kf.timeLabel, 12) || '0:00'}): Match reference framing, subject action, camera move, and lighting transition.`,
        )
        .join('\n')
    : `- Shot 1 (0:00): Opening hook establishing framing, palette, and motion.\n- Shot 2 (mid): Main action, kinetic text/graphics, and camera movement.\n- Shot 3 (${duration}): Closing beat, hero frame hold, and clean outro transition.`;

  const cleanCustom = sanitizeText(customPrompt);
  const extra = cleanCustom ? `\n- Custom Direction: ${cleanCustom}` : '';
  const buildHowTo = (engineNote, fps) =>
    [
      'HOW TO BUILD THIS VIDEO (STEP BY STEP):',
      '1. Inspect reference media using ffprobe/ffmpeg: check exact duration, FPS, resolution, and audio track.',
      `2. Extract reference keyframes & audio onset timestamps (whisper-cli / numpy+soundfile) so cuts land accurately (~${cutInterval}s avg).`,
      `3. Build the composition in ${engineNote} at ${resText}, ${fps}fps, matching palette (${paletteText}) and lighting (${lightingInfo}).`,
      `4. Apply controls: Color Grading=${styleControls?.colorGrading ? 'ON' : 'OFF'}, Camera Motion=${styleControls?.cameraMotion ? 'ON' : 'OFF'}, Beat Sync (${bpm} BPM)=${styleControls?.beatSync ? 'ON' : 'OFF'}, Art Style/Grain=${styleControls?.artStyle ? 'ON' : 'OFF'}.`,
      '5. Preview 3 still frames (start, middle, end) to verify framing, readability, and colors before rendering.',
      `6. Render final H.264 MP4 (yuv420p, ${fps}fps, crisp audio mux) to outputs/recreation.mp4 and verify playback duration.`,
    ].join('\n');

  const promptOptions = [
    {
      id: 'exact',
      label: 'Shot-by-Shot Build',
      badge: 'Same-to-Same',
      description: 'Full step-by-step build prompt matching exact video type, timing, cuts, and look.',
      prompt: `CREATE A ${resolvedType.toUpperCase()} — EXACT RECREATION\n\nSPECS:\n- Video Type: ${resolvedType}\n- Output: ${resText}, ${duration}, 30fps, H.264 MP4\n- Color & Lighting: ${lightingInfo} | Palette: ${paletteText}\n- Pacing: ${styleControls?.beatSync ? `Beat-synced at ${bpm} BPM (~${cutInterval}s/shot)` : `Smooth continuous pacing (~${cutInterval}s/shot)`}${extra}\n\nSHOT-BY-SHOT TIMELINE:\n${timelineBlock}\n\n${buildHowTo('HyperFrames / Remotion / HTML5 Canvas + FFmpeg', 30)}`,
    },
    {
      id: 'upgraded',
      label: 'Cinematic Pro Build',
      badge: 'Upgraded Edit',
      description: 'Upgrades the video with speed ramps, kinetic titles, film grain, and sound design.',
      prompt: `CREATE A ${resolvedType.toUpperCase()} — CINEMATIC PRO UPGRADE\n\nSPECS:\n- Video Type: ${resolvedType} (Cinema-Grade Upgrade)\n- Output: ${resText}, ${duration}, 24fps, anamorphic feel\n- Upgrades: Smooth stabilized dolly/gimbal motion, speed-ramp transitions, volumetric rim light, deeper contrast, subtle 35mm film grain\n- Color & Palette: ${lightingInfo} | ${paletteText}${extra}\n\nSHOT-BY-SHOT TIMELINE:\n${timelineBlock}\n\n${buildHowTo('Remotion or HyperFrames + FFmpeg color grade pass', 24)}`,
    },
    {
      id: 'creative',
      label: 'Viral Motion Edit',
      badge: 'High Retention',
      description: 'Whip-pan match cuts, bold kinetic typography, and beat-drop pacing for Reels/Shorts.',
      prompt: `CREATE A ${resolvedType.toUpperCase()} — HIGH-RETENTION VIRAL EDIT\n\nSPECS:\n- Video Type: ${resolvedType} (Fast Viral Cut)\n- Output: ${resText}, ${duration}, 30fps\n- Style: Whip-pan / zoom-blur match cuts synced to ${bpm} BPM drops, bold animated captions, hook frame in first 0–2s\n- Color & Palette: High-contrast punch | ${paletteText}${extra}\n\nSHOT-BY-SHOT TIMELINE:\n${timelineBlock}\n\n${buildHowTo('HTML5 Canvas / HyperFrames + puppeteer-core + FFmpeg image2pipe', 30)}`,
    },
    {
      id: 'slowmo',
      label: 'Smooth 60fps Editorial',
      badge: 'Slow-Mo Look',
      description: 'Fluid 60fps slow-motion push-in with dreamy depth, soft glow, and clean audio bed.',
      prompt: `CREATE A ${resolvedType.toUpperCase()} — SMOOTH 60FPS EDITORIAL\n\nSPECS:\n- Video Type: ${resolvedType} (Editorial Slow-Motion)\n- Output: ${resText}, ${duration}, 60fps fluid motion\n- Style: Continuous slow push-in, shallow depth of field, subtle atmospheric glow/particles, gentle cross-dissolves\n- Color & Palette: Soft lifted blacks, ${lightingInfo} | ${paletteText}${extra}\n\nSHOT-BY-SHOT TIMELINE:\n${timelineBlock}\n\n${buildHowTo('Remotion (spring-eased motion) + FFmpeg 60fps render', 60)}`,
    },
  ];

  return {
    mode: 'local-prompt',
    mediaKind: 'video',
    model: 'MimicAI Video Build Prompt Generator',
    prompt: promptOptions[0].prompt,
    promptOptions,
    negativePrompt:
      'flickering frames, morphing face, inconsistent identity, jittery camera, unnatural motion, warped limbs, jump cuts, watermark, low bitrate',
  };
}

export async function handleRecreateRequest(req, res) {
  const clientIp = req.socket?.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    sendJson(res, 429, { error: 'Too many requests. Please wait a moment and try again.' });
    return;
  }

  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    sendJson(res, 415, { error: 'Content-Type must be application/json.' });
    return;
  }

  try {
    let totalBytes = 0;
    const chunks = [];
    for await (const chunk of req) {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        sendJson(res, 413, { error: 'Request payload too large.' });
        return;
      }
      chunks.push(chunk);
    }

    const raw = Buffer.concat(chunks).toString('utf8');
    const body = raw ? JSON.parse(raw) : {};
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      sendJson(res, 400, { error: 'Invalid JSON payload.' });
      return;
    }

    const isVideo = body.mode === 'video' || body.referenceAnalysis?.mediaType === 'video';
    const result = isVideo ? buildVideoPromptOptions(body) : buildPhotoPromptOptions(body);
    sendJson(res, 200, result);
  } catch {
    sendJson(res, 400, { error: 'Invalid request payload.' });
  }
}
