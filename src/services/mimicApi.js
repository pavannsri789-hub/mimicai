/**
 * MimicAI Pipeline Service
 *
 * Modular integration layer designed to connect to AI video/image generation
 * backends (e.g., Google Veo, Runway Gen-3/Gen-4, or server-side FFmpeg + LUT pipelines).
 * Currently runs deterministic client-side simulation with realistic stage callbacks.
 */

export const DEFAULT_STYLE_CONTROLS = {
  colorGrading: true,
  cameraMotion: true,
  beatSync: false,
  artStyle: true,
};

/**
 * Detects social media platform from a pasted URL.
 * @param {string} url
 * @returns {'instagram' | 'tiktok' | 'youtube' | 'web' | null}
 */
export function detectSocialPlatform(url) {
  if (!url) return null;
  const lower = url.toLowerCase();
  if (lower.includes('instagram.com') || lower.includes('instagr.am')) return 'instagram';
  if (lower.includes('tiktok.com')) return 'tiktok';
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  return 'web';
}

/**
 * Extracts visual style, color grading, transitions, and pacing metadata
 * from a reference file, social media URL, or trending template.
 *
 * Replace the body of this function with a `fetch('/api/analyze', ...)` call
 * to your vision/FFmpeg analysis backend when deploying to production.
 *
 * @param {Object} params
 * @param {File|null} [params.file]
 * @param {string} [params.url]
 * @param {Object|null} [params.template]
 * @returns {Promise<Object>} StyleAnalysisResult
 */
export async function analyzeReferenceMedia({ file = null, url = '', template = null }) {
  // Simulate network / vision model analysis latency
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (template) {
    return {
      id: `ref_${template.id}_${Date.now()}`,
      title: template.title,
      sourceType: 'template',
      platform: 'template',
      mediaType: template.mediaType,
      colorProfile: template.colorProfile,
      motionProfile: template.motionProfile,
      pacingProfile: template.pacingProfile,
      artStyle: template.artStyle,
      extractedTags: template.tags,
      summary: `Extracted ${template.colorProfile.lutName} palette, ${template.motionProfile.cameraMove.toLowerCase()}, and ${template.pacingProfile.bpm} BPM pacing.`,
    };
  }

  if (url && url.trim()) {
    const platform = detectSocialPlatform(url.trim());
    const platformLabels = {
      instagram: 'Instagram Reel',
      tiktok: 'TikTok Clip',
      youtube: 'YouTube Short',
      web: 'Social Link',
    };

    return {
      id: `ref_url_${Date.now()}`,
      title: `${platformLabels[platform] || 'Social'} Reference`,
      sourceType: 'url',
      platform,
      sourceUrl: url.trim(),
      mediaType: 'video',
      colorProfile: {
        name: 'High-Contrast Filmic',
        palette: ['#0f172a', '#0ea5e9', '#f97316', '#f8fafc'],
        cssFilter: 'contrast(1.18) saturate(1.22) brightness(0.96)',
        lutName: 'Viral_Teal_Amber_v3.cube',
      },
      motionProfile: {
        cameraMove: 'Whip Pan + Speed Ramp',
        transitionType: 'Beat-Locked Match Cut',
        animationClass: 'mimic-motion-zoom',
      },
      pacingProfile: {
        bpm: 124,
        cutIntervalSec: 0.9,
        rhythmTag: 'Fast Viral Cut',
      },
      artStyle: {
        label: 'Crisp Creator Grade',
        badge: '4K Sharpness + Halation',
      },
      extractedTags: [
        platformLabels[platform],
        '124 BPM Sync',
        'Speed Ramp',
        'Teal & Amber LUT',
      ],
      summary: `Parsed ${platformLabels[platform]} stream: detected 124 BPM beat cuts, whip-pan transitions, and high-contrast filmic grading.`,
    };
  }

  if (file) {
    const isVideo = file.type.startsWith('video/') || /\.(mp4|mov|webm)$/i.test(file.name);
    const visual = !isVideo ? await extractImageVisualProfile(file) : null;
    const videoProfile = isVideo ? await extractVideoKeyframesProfile(file) : null;

    const activeVisual = visual || videoProfile?.visualProfile || null;
    const palette = activeVisual?.palette || ['#18181b', '#6366f1', '#ec4899', '#e4e4e7'];
    const lightingDesc = activeVisual
      ? `${activeVisual.lightingKey}, ${activeVisual.contrastLabel}, ${activeVisual.temperature} tones`
      : 'Moody Editorial Contrast';
    const framingDesc = activeVisual?.aspectLabel || (isVideo ? 'Video Frame' : 'Portrait');
    const durationText = videoProfile?.durationLabel || null;

    return {
      id: `ref_file_${Date.now()}`,
      title: file.name,
      sourceType: 'file',
      platform: 'local',
      mediaType: isVideo ? 'video' : 'image',
      visualProfile: activeVisual,
      keyframes: videoProfile?.keyframes || [],
      durationSec: videoProfile?.durationSec || null,
      durationLabel: durationText,
      colorProfile: {
        name: lightingDesc,
        palette,
        cssFilter: activeVisual?.cssFilter || 'contrast(1.15) saturate(1.25)',
        lutName: activeVisual
          ? `${activeVisual.temperature}_${activeVisual.lightingKey}`.replace(/\s+/g, '_')
          : 'Uploaded_Reference',
      },
      motionProfile: {
        cameraMove: isVideo
          ? `${framingDesc} · ${videoProfile?.keyframes?.length || 0} Keyframes`
          : `${framingDesc} Framing`,
        transitionType: isVideo ? 'Scene Cut Timeline' : 'Static Editorial Composition',
        animationClass: 'mimic-motion-pan',
      },
      pacingProfile: {
        bpm: 110,
        cutIntervalSec: videoProfile?.shotIntervalSec || 1.4,
        rhythmTag: durationText ? `${durationText} Clip` : isVideo ? 'Video Clip' : 'Single Frame',
      },
      artStyle: {
        label: activeVisual ? `${activeVisual.lightingKey} ${isVideo ? 'Video' : 'Photography'}` : 'Editorial Film',
        badge: activeVisual ? `${activeVisual.contrastLabel} · ${framingDesc}` : '35mm Texture',
      },
      extractedTags: [
        framingDesc,
        durationText ? `Duration ${durationText}` : activeVisual ? activeVisual.lightingKey : 'Reference',
        activeVisual ? `${activeVisual.temperature} Palette` : 'Motion',
        activeVisual ? activeVisual.contrastLabel : 'Editorial',
      ],
      summary: videoProfile
        ? `Analyzed video ${file.name} (${videoProfile.width}×${videoProfile.height}, ${framingDesc}, ${durationText}): extracted ${videoProfile.keyframes.length} keyframes with ${activeVisual.lightingKey.toLowerCase()}, ${activeVisual.temperature.toLowerCase()} palette (${palette.join(', ')}).`
        : activeVisual
          ? `Analyzed ${file.name} (${activeVisual.width}×${activeVisual.height}, ${framingDesc}): ${activeVisual.lightingKey.toLowerCase()}, ${activeVisual.contrastLabel.toLowerCase()}, ${activeVisual.temperature.toLowerCase()} color palette (${palette.join(', ')}).`
          : `Analyzed ${file.name}: extracted temporal motion vectors and tonal curve.`,
    };
  }

  return null;
}

/**
 * Inspects actual pixels of an uploaded image file on an offscreen canvas
 * to extract real dominant colors, luminance, contrast, temperature, and aspect ratio.
 */
async function extractImageVisualProfile(file) {
  try {
    const url = URL.createObjectURL(file);
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    URL.revokeObjectURL(url);

    const width = img.naturalWidth || 1080;
    const height = img.naturalHeight || 1080;
    const ratio = width / height;
    let aspectLabel = 'Square 1:1';
    if (ratio < 0.72) aspectLabel = 'Vertical 9:16';
    else if (ratio < 0.92) aspectLabel = 'Portrait 4:5';
    else if (ratio > 1.35) aspectLabel = 'Widescreen 16:9';

    const size = 48;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    let rSum = 0;
    let bSum = 0;
    const lums = [];
    const buckets = new Map();

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      rSum += r;
      bSum += b;
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      lums.push(lum);

      // Quantize to 32-step buckets to find dominant colors
      const qr = Math.round(r / 32) * 32;
      const qg = Math.round(g / 32) * 32;
      const qb = Math.round(b / 32) * 32;
      const hex = `#${[qr, qg, qb]
        .map((v) => Math.min(255, v).toString(16).padStart(2, '0'))
        .join('')}`;
      buckets.set(hex, (buckets.get(hex) || 0) + 1);
    }

    const total = lums.length || 1;
    const avgLum = lums.reduce((a, b) => a + b, 0) / total;
    const variance = lums.reduce((a, b) => a + (b - avgLum) ** 2, 0) / total;
    const stdDev = Math.sqrt(variance);

    const avgR = rSum / total;
    const avgB = bSum / total;

    const lightingKey =
      avgLum < 85 ? 'Low-Key Dark' : avgLum > 170 ? 'High-Key Bright' : 'Balanced Studio';
    const contrastLabel =
      stdDev > 62 ? 'High-Contrast' : stdDev < 36 ? 'Soft Flat' : 'Natural Contrast';
    const temperature =
      avgR - avgB > 18 ? 'Warm Golden' : avgB - avgR > 18 ? 'Cool Cyan-Blue' : 'Neutral';

    const palette = [...buckets.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([hex]) => hex);

    return {
      width,
      height,
      aspectLabel,
      lightingKey,
      contrastLabel,
      temperature,
      palette,
      cssFilter: `contrast(${stdDev > 62 ? 1.18 : 1.08}) saturate(1.12)`,
    };
  } catch {
    return null;
  }
}

function formatTimestamp(sec) {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Samples 4 keyframes evenly across an uploaded video using an offscreen <video> + <canvas>,
 * extracting real dimensions, duration, aspect ratio, dominant colors, and lighting profile.
 */
async function extractVideoKeyframesProfile(file) {
  const url = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'metadata';

  try {
    await new Promise((resolve, reject) => {
      video.onloadedmetadata = resolve;
      video.onerror = reject;
      video.src = url;
    });

    const durationSec = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4;
    const width = video.videoWidth || 1080;
    const height = video.videoHeight || 1920;
    const ratio = width / height;
    let aspectLabel = 'Square 1:1';
    if (ratio < 0.72) aspectLabel = 'Vertical 9:16';
    else if (ratio < 0.92) aspectLabel = 'Portrait 4:5';
    else if (ratio > 1.35) aspectLabel = 'Widescreen 16:9';

    const fractions = [0.05, 0.35, 0.65, 0.92];
    const keyframes = [];
    const canvas = document.createElement('canvas');
    const maxDim = 480;
    const scale = Math.min(1, maxDim / Math.max(width, height));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');

    for (let i = 0; i < fractions.length; i += 1) {
      const targetTime = Math.min(durationSec - 0.05, Math.max(0, durationSec * fractions[i]));
      await new Promise((resolve) => {
        const onSeeked = () => {
          video.removeEventListener('seeked', onSeeked);
          resolve();
        };
        video.addEventListener('seeked', onSeeked);
        video.currentTime = targetTime;
        setTimeout(resolve, 600);
      });

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      keyframes.push({
        index: i + 1,
        timeSec: Number(targetTime.toFixed(1)),
        timeLabel: formatTimestamp(targetTime),
        dataUrl,
      });
    }

    // Analyze lighting & dominant colors from the middle frame
    const analyzeCanvas = document.createElement('canvas');
    analyzeCanvas.width = 48;
    analyzeCanvas.height = 48;
    const aCtx = analyzeCanvas.getContext('2d');
    aCtx.drawImage(canvas, 0, 0, 48, 48);
    const { data } = aCtx.getImageData(0, 0, 48, 48);

    let rSum = 0;
    let bSum = 0;
    const lums = [];
    const buckets = new Map();
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      rSum += r;
      bSum += b;
      lums.push(0.2126 * r + 0.7152 * g + 0.0722 * b);
      const qr = Math.round(r / 32) * 32;
      const qg = Math.round(g / 32) * 32;
      const qb = Math.round(b / 32) * 32;
      const hex = `#${[qr, qg, qb].map((v) => Math.min(255, v).toString(16).padStart(2, '0')).join('')}`;
      buckets.set(hex, (buckets.get(hex) || 0) + 1);
    }

    const total = lums.length || 1;
    const avgLum = lums.reduce((a, b) => a + b, 0) / total;
    const stdDev = Math.sqrt(lums.reduce((a, b) => a + (b - avgLum) ** 2, 0) / total);
    const avgR = rSum / total;
    const avgB = bSum / total;
    const lightingKey = avgLum < 85 ? 'Low-Key Dark' : avgLum > 170 ? 'High-Key Bright' : 'Balanced Studio';
    const contrastLabel = stdDev > 62 ? 'High-Contrast' : stdDev < 36 ? 'Soft Flat' : 'Natural Contrast';
    const temperature = avgR - avgB > 18 ? 'Warm Golden' : avgB - avgR > 18 ? 'Cool Cyan-Blue' : 'Neutral';
    const palette = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([hex]) => hex);

    return {
      width,
      height,
      durationSec,
      durationLabel: formatTimestamp(durationSec),
      shotIntervalSec: Number((durationSec / Math.max(1, keyframes.length)).toFixed(1)),
      keyframes,
      visualProfile: {
        width,
        height,
        aspectLabel,
        lightingKey,
        contrastLabel,
        temperature,
        palette,
        cssFilter: `contrast(${stdDev > 62 ? 1.18 : 1.08}) saturate(1.12)`,
      },
    };
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Generates the recreated media output by applying the analyzed reference style
 * onto the user's subject media.
 *
 * Replace the body of this function with your Veo / Runway / FFmpeg job submission
 * and polling loop when connecting a live backend.
 *
 * @param {Object} params
 * @param {Object} params.referenceAnalysis
 * @param {Object} params.subjectMedia - { file, previewUrl, mediaType, name }
 * @param {Object} params.styleControls - { colorGrading, cameraMotion, beatSync, artStyle }
 * @param {string} [params.customPrompt]
 * @param {Function} [params.onProgress] - Callback ({ stage, percent, detail })
 * @returns {Promise<Object>} RecreationResult
 */
export async function generateRecreatedMedia({
  mode = 'photo',
  referenceItem = null,
  referenceAnalysis,
  subjectMedia,
  styleControls,
  customPrompt = '',
  onProgress,
}) {
  const isVideo = mode === 'video' || referenceAnalysis?.mediaType === 'video';
  const stages = [
    { stage: 'Analyzing reference...', percent: 18, detail: 'Extracting LUTs, motion vectors & cut cadence' },
    { stage: 'Analyzing reference...', percent: 34, detail: `Locking ${referenceAnalysis?.colorProfile?.lutName || 'style profile'}` },
    { stage: 'Mapping subject...', percent: 52, detail: 'Isolating subject silhouette & depth planes' },
    { stage: 'Mapping subject...', percent: 68, detail: 'Aligning lighting & camera perspective' },
    { stage: 'Rendering output...', percent: 85, detail: 'Generating styled recreation via AI pipeline' },
  ];

  for (const step of stages) {
    if (onProgress) onProgress(step);
    await new Promise((resolve) => setTimeout(resolve, 360));
  }

  // Build CSS filter & overlay simulation based on active style controls
  const activeFilters = [];
  if (styleControls.colorGrading && referenceAnalysis?.colorProfile?.cssFilter) {
    activeFilters.push(referenceAnalysis.colorProfile.cssFilter);
  }
  if (styleControls.artStyle) {
    activeFilters.push('brightness(1.04)');
  }

  const appliedPipeline = [
    styleControls.colorGrading && 'Color Grading & LUT',
    styleControls.cameraMotion && 'Camera Motion',
    styleControls.beatSync && `Beat Sync (${referenceAnalysis?.pacingProfile?.bpm || 120} BPM)`,
    styleControls.artStyle && (referenceAnalysis?.artStyle?.label || 'Art Style'),
  ].filter(Boolean);

  let generatedPrompt = '';
  let promptOptions = [];
  let negativePrompt =
    'blurry, distorted face, altered identity, extra limbs, overexposed highlights, watermark, low resolution';
  let generationMode = 'local-prompt';
  let notice = '';
  let engineLabel = 'MimicAI Local Pixel Analyzer';

  if (subjectMedia?.previewUrl || referenceItem?.previewUrl || referenceAnalysis) {
    try {
      const subjectImageDataUrl =
        subjectMedia?.previewUrl && subjectMedia.mediaType !== 'video'
          ? await toRasterDataUrl(subjectMedia.previewUrl)
          : null;
      const referenceImageDataUrl =
        referenceItem?.mediaType !== 'video' && referenceItem?.previewUrl
          ? await toRasterDataUrl(referenceItem.previewUrl)
          : null;

      const keyframeDataUrls = (referenceAnalysis?.keyframes || [])
        .map((kf) => kf.dataUrl)
        .filter(Boolean);

      const apiRes = await fetch('/api/recreate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: isVideo ? 'video' : 'photo',
          referenceImageDataUrl,
          referenceKeyframes: keyframeDataUrls,
          subjectImageDataUrl,
          referenceAnalysis,
          referenceSummary: referenceAnalysis?.summary || '',
          styleControls,
          customPrompt,
        }),
      });

      const payload = await apiRes.json();
      if (apiRes.ok && (payload.promptOptions?.length || payload.prompt)) {
        generatedPrompt = payload.prompt || payload.promptOptions[0].prompt;
        promptOptions = payload.promptOptions || [];
        negativePrompt = payload.negativePrompt || negativePrompt;
        generationMode = payload.mode || 'local-prompt';
        notice = payload.notice || '';
        engineLabel =
          payload.mode === 'gemini-prompt'
            ? `Gemini (${payload.model || 'gemini-2.5-flash'})`
            : payload.model || 'MimicAI Local Pixel Analyzer';
      } else if (payload.error) {
        notice = `Live Gemini Vision unavailable (${payload.error}). Using local pixel analyzer.`;
      }
    } catch {
      notice = 'Could not reach /api/recreate. Using local pixel analyzer.';
    }
  }

  if (!promptOptions.length) {
    const visual = referenceAnalysis?.visualProfile;
    const paletteText = referenceAnalysis?.colorProfile?.palette?.join(', ') || '';
    const lightingInfo = visual
      ? `${visual.lightingKey}, ${visual.contrastLabel}, ${visual.temperature} tones, palette (${paletteText})`
      : `${referenceAnalysis?.colorProfile?.name || 'reference color grade'}${paletteText ? `, palette (${paletteText})` : ''}`;
    const framing = visual?.aspectLabel || referenceAnalysis?.motionProfile?.cameraMove || 'portrait framing';
    const extra = customPrompt.trim() ? ` Additional instructions: ${customPrompt.trim()}.` : '';

    promptOptions = isVideo
      ? [
          {
            id: 'exact',
            label: 'Shot-by-Shot Match',
            badge: 'Same-to-Same Video',
            description: 'Video prompt matching clip duration, shot timestamps, camera motion, and pacing.',
            prompt: `VIDEO GENERATION PROMPT (${referenceAnalysis?.durationLabel || '0:08'}, ${framing}, 24fps): Recreate the reference video scene-for-scene using the subject with consistent facial identity across all frames. Match camera movement, transitions, and lighting (${lightingInfo}).${extra}`,
          },
          {
            id: 'upgraded',
            label: 'Cinematic Reel Pro',
            badge: 'Upgraded Video',
            description: 'Elevates the clip with gimbal tracking, speed ramps, rim light, and sound cues.',
            prompt: `VIDEO GENERATION PROMPT (${referenceAnalysis?.durationLabel || '0:08'}, ${framing}, 24fps, anamorphic): Upgraded recreation with smooth gimbal push-in, speed-ramp transitions, volumetric rim lighting, and refined ${lightingInfo}.${extra}`,
          },
          {
            id: 'creative',
            label: 'Viral Motion Twist',
            badge: 'Dynamic Edit',
            description: 'Whip-pan match cuts, beat-synced energy, and bold moody atmosphere.',
            prompt: `VIDEO GENERATION PROMPT (${referenceAnalysis?.durationLabel || '0:08'}, ${framing}, 30fps): Dynamic edit with whip-pan match cuts, atmospheric haze, moody reflections, and high-contrast ${lightingInfo}.${extra}`,
          },
          {
            id: 'slowmo',
            label: 'Smooth Slow-Mo',
            badge: '60fps Editorial',
            description: 'Fluid slow-motion glide with dreamy depth of field.',
            prompt: `VIDEO GENERATION PROMPT (${referenceAnalysis?.durationLabel || '0:08'}, ${framing}, 60fps slow-motion): Ultra-smooth slow camera push-in, natural hair and fabric movement, shallow depth of field, and ${lightingInfo}.${extra}`,
          },
        ]
      : [
          {
            id: 'exact',
            label: 'Exact Match',
            badge: 'Same-to-Same',
            description: 'Closely mirrors Image 1 pose, outfit, background, and lighting with Image 2.',
            prompt: `Recreate the exact scene, pose, outfit, background, and composition of Image 1 (Reference), replacing the person/subject with the exact person from Image 2 (User Subject) while preserving their facial identity and features. Match lighting and color: ${lightingInfo}. Framing: ${framing}.${extra}`,
          },
          {
            id: 'upgraded',
            label: 'Upgraded Style',
            badge: 'Cinematic Pro',
            description: 'Elevates the reference with richer dynamic range, rim lighting, and 35mm texture.',
            prompt: `Create an upgraded, cinema-grade recreation of Image 1 featuring the exact subject from Image 2. Enhanced with sculpted key light, subtle rim lighting, deeper shadow roll-off, refined ${lightingInfo}, 85mm prime lens, ${framing}, and subtle 35mm film grain.${extra}`,
          },
          {
            id: 'creative',
            label: 'Creative Twist',
            badge: 'Bold Reimagine',
            description: 'Reimagines the reference vibe with dramatic atmosphere and moody reflections.',
            prompt: `Reimagine Image 1’s composition with the exact subject from Image 2 in a bold twilight or golden-hour setting with soft volumetric haze, cinematic backlight, glowing bokeh, and contrast inspired by palette (${paletteText || 'deep shadows and warm highlights'}).${extra}`,
          },
          {
            id: 'minimal',
            label: 'Clean Editorial',
            badge: 'Minimalist',
            description: 'Strips distractions into a crisp, high-fashion studio portrait look.',
            prompt: `Minimalist high-fashion editorial adaptation of Image 1 featuring the exact subject from Image 2 against a clean textured studio backdrop with diffused softbox lighting, ${framing}, crisp sharp focus, luxury lookbook aesthetic.${extra}`,
          },
        ];
    generatedPrompt = promptOptions[0].prompt;
  }

  if (onProgress) {
    onProgress({ stage: 'Rendering output...', percent: 100, detail: 'Prompt suggestions ready' });
  }

  return {
    jobId: `job_${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
    subjectPreviewUrl: subjectMedia?.previewUrl || null,
    generatedPrompt,
    promptOptions,
    negativePrompt,
    generationMode,
    notice,
    subjectMediaType: subjectMedia?.mediaType || 'image',
    subjectName: subjectMedia?.name || 'Subject',
    cssFilter: activeFilters.join(' ') || 'none',
    appliedPipeline,
    customPrompt: customPrompt.trim(),
    renderSpecs: {
      resolution: '1080 × 1920',
      fps: styleControls.beatSync ? '60 fps' : '30 fps',
      engine: engineLabel,
    },
  };
}

/**
 * Converts any blob:/data: image URL (including SVG) into a raster PNG data URL
 * suitable for sending to multimodal AI image endpoints.
 */
async function toRasterDataUrl(imageUrl) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = imageUrl;
  });

  const maxDim = 1024;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1024, img.naturalHeight || 1024));
  const width = Math.max(1, Math.round((img.naturalWidth || 1024) * scale));
  const height = Math.max(1, Math.round((img.naturalHeight || 1024) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', 0.9);
}
