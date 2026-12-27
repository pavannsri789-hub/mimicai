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

function buildVideoPromptOptions({ referenceAnalysis, styleControls, customPrompt }) {
  const visual = referenceAnalysis?.visualProfile;
  const paletteText = Array.isArray(referenceAnalysis?.colorProfile?.palette)
    ? referenceAnalysis.colorProfile.palette.slice(0, 6).map((c) => sanitizeText(c, 16)).join(', ')
    : '';
  const aspect = sanitizeText(visual?.aspectLabel, 40) || 'Vertical 9:16';
  const duration = sanitizeText(referenceAnalysis?.durationLabel, 16) || '0:08';
  const bpm = Number.isFinite(Number(referenceAnalysis?.pacingProfile?.bpm))
    ? Math.min(240, Math.max(40, Number(referenceAnalysis.pacingProfile.bpm)))
    : 118;
  const cutInterval = Number.isFinite(Number(referenceAnalysis?.pacingProfile?.cutIntervalSec))
    ? Math.min(30, Math.max(0.2, Number(referenceAnalysis.pacingProfile.cutIntervalSec)))
    : 1.5;
  const lightingInfo = visual
    ? `${sanitizeText(visual.lightingKey, 40)}, ${sanitizeText(visual.contrastLabel, 40)}, ${sanitizeText(visual.temperature, 40)} tones, palette (${paletteText})`
    : sanitizeText(referenceAnalysis?.colorProfile?.name, 80) || 'cinematic balanced lighting';
  const keyframes = Array.isArray(referenceAnalysis?.keyframes)
    ? referenceAnalysis.keyframes.slice(0, 6)
    : [];
  const shotTimeline = keyframes.length
    ? keyframes
        .map(
          (kf, idx) =>
            `Shot ${Number(kf.index) || idx + 1} (${sanitizeText(kf.timeLabel, 12) || '0:00'}): match reference framing, subject motion, and camera move`,
        )
        .join('; ')
    : `Opening shot (0:00): establish scene and subject; Mid shot: dynamic camera movement and action; Closing shot (${duration}): hold frame and resolve transition`;
  const motionClause = styleControls?.cameraMotion
    ? 'Match exact camera movement (dolly/gimbal tracking, pan speed, and lens parallax).'
    : 'Keep camera steady on a locked tripod.';
  const pacingClause = styleControls?.beatSync
    ? `Cut and speed-ramp on the beat at ${bpm} BPM (~${cutInterval}s per shot).`
    : `Smooth continuous pacing across the ${duration} clip.`;
  const finishClause = styleControls?.artStyle
    ? 'Natural 180-degree shutter motion blur, subtle 35mm film grain, rich dynamic range.'
    : 'Clean digital cinema sharpness with realistic motion blur.';
  const cleanCustom = sanitizeText(customPrompt);
  const extra = cleanCustom ? ` Additional direction: ${cleanCustom}.` : '';

  const promptOptions = [
    {
      id: 'exact',
      label: 'Shot-by-Shot Match',
      badge: 'Same-to-Same Video',
      description: 'Video prompt matching clip duration, shot timestamps, camera motion, and pacing.',
      prompt: `VIDEO GENERATION PROMPT (${duration}, ${aspect}, 24fps): Recreate the reference video scene-for-scene with consistent framing, lighting, and subject motion across all frames. Timeline: ${shotTimeline}. ${motionClause} ${pacingClause} Lighting & color grade: ${lightingInfo}. ${finishClause} Smooth temporal consistency, no frame flickering.${extra}`,
    },
    {
      id: 'upgraded',
      label: 'Cinematic Reel Pro',
      badge: 'Upgraded Video',
      description: 'Elevates the clip with gimbal tracking, speed ramps, rim light, and sound cues.',
      prompt: `VIDEO GENERATION PROMPT (${duration}, ${aspect}, 24fps, anamorphic cinema): Upgraded high-budget recreation of the reference video featuring smooth stabilized gimbal push-in, crisp speed-ramp transitions, sculpted key light with volumetric rim highlights, deeper shadow contrast, and refined ${lightingInfo}. Timeline: ${shotTimeline}. ${pacingClause} Ambient cinematic audio cues, realistic physics and motion blur.${extra}`,
    },
    {
      id: 'creative',
      label: 'Viral Motion Twist',
      badge: 'Dynamic Edit',
      description: 'Whip-pan match cuts, beat-synced energy, and bold moody atmosphere.',
      prompt: `VIDEO GENERATION PROMPT (${duration}, ${aspect}, 30fps, high-energy viral edit): Dynamic reimagining of the reference video with whip-pan and optical-flow match cuts synced to ${bpm} BPM. Subject moves confidently through a moody golden-hour or neon-lit environment with atmospheric haze, glowing bokeh, and high-contrast ${lightingInfo}. Seamless camera orbit, punchy speed ramps on beat drops, consistent character motion.${extra}`,
    },
    {
      id: 'slowmo',
      label: 'Smooth Slow-Mo',
      badge: '60fps Editorial',
      description: 'Fluid slow-motion glide with dreamy depth of field and subtle atmospheric motion.',
      prompt: `VIDEO GENERATION PROMPT (${duration}, ${aspect}, 60fps slow-motion): Fluid, ultra-smooth slow-motion video recreation of the reference clip. Continuous slow camera push-in with shallow depth of field, natural hair and fabric movement, floating subtle dust or light particles, soft volumetric glow, and color grade matched to ${lightingInfo}. Serene cinematic pacing, zero frame jitter, sharp focus on subject.${extra}`,
    },
  ];

  return {
    mode: 'local-prompt',
    mediaKind: 'video',
    model: 'MimicAI Video Prompt Analyzer',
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
