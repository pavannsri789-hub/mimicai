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
 * Extracts a YouTube video ID from standard watch, youtu.be, shorts, or embed URLs.
 */
export function extractYouTubeVideoId(url) {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/,
  );
  return match ? match[1] : null;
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
    const cleanUrl = url.trim();
    const platform = detectSocialPlatform(cleanUrl);
    const ytId = extractYouTubeVideoId(cleanUrl);
    const thumbnailUrl = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : null;
    const platformLabels = {
      instagram: 'Instagram Reel',
      tiktok: 'TikTok Clip',
      youtube: ytId ? 'YouTube Thumbnail' : 'YouTube Short',
      web: 'Social Link',
    };

    return {
      id: `ref_url_${Date.now()}`,
      title: `${platformLabels[platform] || 'Social'} Reference`,
      sourceType: 'url',
      platform,
      sourceUrl: cleanUrl,
      thumbnailUrl,
      mediaType: ytId ? 'image' : 'video',
      colorProfile: {
        name: 'High-Contrast Filmic',
        palette: ['#0f172a', '#0ea5e9', '#f97316', '#f8fafc'],
        cssFilter: 'contrast(1.18) saturate(1.22) brightness(0.96)',
        lutName: ytId ? 'YT_Thumbnail_Contrast' : 'Viral_Teal_Amber_v3.cube',
      },
      motionProfile: {
        cameraMove: ytId ? 'Widescreen 16:9 Thumbnail Framing' : 'Whip Pan + Speed Ramp',
        transitionType: ytId ? 'High-CTR Focal Composition' : 'Beat-Locked Match Cut',
        animationClass: 'mimic-motion-zoom',
      },
      pacingProfile: {
        bpm: 124,
        cutIntervalSec: 0.9,
        rhythmTag: ytId ? '16:9 Thumbnail' : 'Fast Viral Cut',
      },
      artStyle: {
        label: ytId ? 'Bold YouTube Thumbnail' : 'Crisp Creator Grade',
        badge: ytId ? 'High Contrast + Expressive Subject' : '4K Sharpness + Halation',
      },
      extractedTags: [
        platformLabels[platform],
        ytId ? '16:9 Thumbnail' : '124 BPM Sync',
        'High Contrast',
        'Bold Focal Point',
      ],
      summary: ytId
        ? 'Grabbed YouTube thumbnail (16:9) — ready to recreate its layout, lighting, bold contrast, and composition with your own subject.'
        : `Parsed ${platformLabels[platform]} stream: detected high-contrast viral grading and dynamic framing.`,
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
      detectedVideoType: videoProfile?.detectedVideoType || null,
      typeReason: videoProfile?.typeReason || null,
      motionLevel: videoProfile?.motionLevel || null,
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
        videoProfile?.detectedVideoType || framingDesc,
        durationText ? `Duration ${durationText}` : activeVisual ? activeVisual.lightingKey : 'Reference',
        activeVisual ? `${activeVisual.temperature} Palette` : 'Motion',
        activeVisual ? activeVisual.contrastLabel : 'Editorial',
      ],
      summary: videoProfile
        ? `Detected type: ${videoProfile.detectedVideoType} (${videoProfile.typeReason}). Specs: ${videoProfile.width}×${videoProfile.height}, ${framingDesc}, ${durationText}, ${activeVisual.lightingKey.toLowerCase()}, ${activeVisual.temperature.toLowerCase()} palette (${palette.join(', ')}).`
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
    const framePixels = [];
    const canvas = document.createElement('canvas');
    const maxDim = 480;
    const scale = Math.min(1, maxDim / Math.max(width, height));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');

    const diffCanvas = document.createElement('canvas');
    diffCanvas.width = 32;
    diffCanvas.height = 32;
    const dCtx = diffCanvas.getContext('2d');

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

      dCtx.drawImage(canvas, 0, 0, 32, 32);
      framePixels.push(new Uint8ClampedArray(dCtx.getImageData(0, 0, 32, 32).data));

      keyframes.push({
        index: i + 1,
        timeSec: Number(targetTime.toFixed(1)),
        timeLabel: formatTimestamp(targetTime),
        dataUrl,
      });
    }

    // Measure average frame-to-frame pixel difference to classify motion / cut style
    let totalDiff = 0;
    let pairs = 0;
    for (let p = 1; p < framePixels.length; p += 1) {
      const a = framePixels[p - 1];
      const b = framePixels[p];
      let sum = 0;
      for (let i = 0; i < a.length; i += 4) {
        sum +=
          (Math.abs(a[i] - b[i]) +
            Math.abs(a[i + 1] - b[i + 1]) +
            Math.abs(a[i + 2] - b[i + 2])) /
          3;
      }
      totalDiff += sum / (a.length / 4);
      pairs += 1;
    }
    const motionScore = pairs ? totalDiff / pairs : 0;
    const motionLevel =
      motionScore > 42
        ? 'High Scene-Change (Fast Cuts / Multi-Scene)'
        : motionScore > 18
          ? 'Moderate Motion (Tracking / Smooth Edits)'
          : 'Low Motion (Static / Single-Scene)';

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

    // Heuristic classification of Video Type based on real frame diff, aspect, duration & lighting
    let detectedVideoType = 'Cinematic Edit / B-Roll';
    let typeReason = 'Balanced framing with moderate visual motion';
    if (ratio < 0.8 && motionScore > 42) {
      detectedVideoType = 'Viral Fast-Cut Reel / Short';
      typeReason = 'Vertical framing with high scene-to-scene change across extracted shots';
    } else if (motionScore <= 18 && lightingKey === 'Low-Key Dark') {
      detectedVideoType = 'Moody Portrait / Lyric Video Background';
      typeReason = 'Minimal background movement with dark low-key lighting';
    } else if (motionScore <= 18 && ratio < 0.9) {
      detectedVideoType = 'Talking-Head / Podcast Clip';
      typeReason = 'Vertical framing with steady camera and low scene change';
    } else if (motionScore <= 18) {
      detectedVideoType = 'Static Studio / Explainer Video';
      typeReason = 'Consistent single-location framing with minimal frame change';
    } else if (lightingKey === 'High-Key Bright' && contrastLabel === 'High-Contrast') {
      detectedVideoType = 'Motion Graphic / Bold Explainer';
      typeReason = 'Bright high-contrast frames with clear graphic transitions';
    } else if (ratio > 1.35 && lightingKey === 'Low-Key Dark') {
      detectedVideoType = 'Dark Cinematic Widescreen Edit';
      typeReason = '16:9 widescreen framing with moody low-key lighting';
    } else if (ratio < 0.8) {
      detectedVideoType = 'Smooth Vertical Reel / Story Edit';
      typeReason = '9:16 vertical clip with smooth tracking/movement';
    }

    return {
      width,
      height,
      durationSec,
      durationLabel: formatTimestamp(durationSec),
      shotIntervalSec: Number((durationSec / Math.max(1, keyframes.length)).toFixed(1)),
      keyframes,
      motionScore: Number(motionScore.toFixed(1)),
      motionLevel,
      detectedVideoType,
      typeReason,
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
  videoType = 'Auto-Detect',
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

  // Only hit local Vite /api/recreate middleware during dev; production runs cleanly 100% client-side with zero 404s.
  if (import.meta.env.DEV && (subjectMedia?.previewUrl || referenceItem?.previewUrl || referenceAnalysis)) {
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
          videoType,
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
        notice = `Live API unavailable (${payload.error}). Using local pixel analyzer.`;
      }
    } catch {
      // Silently fall back to built-in browser analyzer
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
      ? buildExecutableVideoPrompts({
          referenceAnalysis,
          styleControls,
          videoType,
          customPrompt,
        })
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
 * Builds rich, executable video-creation prompts (not just layouts) with Video Type,
 * exact technical specs, shot-by-shot timeline, step-by-step build workflow, and render checks.
 */
function buildExecutableVideoPrompts({ referenceAnalysis, styleControls, videoType, customPrompt }) {
  const visual = referenceAnalysis?.visualProfile;
  const paletteText = referenceAnalysis?.colorProfile?.palette?.join(', ') || '#09090b, #06b6d4, #8b5cf6';
  const aspect = visual?.aspectLabel || 'Vertical 9:16 (1080x1920)';
  const resText = aspect.includes('16:9')
    ? '1920x1080 (16:9)'
    : aspect.includes('4:5')
      ? '1080x1350 (4:5)'
      : aspect.includes('1:1')
        ? '1080x1080 (1:1)'
        : '1080x1920 (9:16)';
  const duration = referenceAnalysis?.durationLabel || '0:15';
  const bpm = referenceAnalysis?.pacingProfile?.bpm || 118;
  const cutInterval = referenceAnalysis?.pacingProfile?.cutIntervalSec || 1.5;
  const lightingInfo = visual
    ? `${visual.lightingKey}, ${visual.contrastLabel}, ${visual.temperature} tones`
    : referenceAnalysis?.colorProfile?.name || 'Cinematic balanced contrast';
  const resolvedType =
    videoType && videoType !== 'Auto-Detect'
      ? videoType
      : referenceAnalysis?.detectedVideoType
        ? referenceAnalysis.detectedVideoType
        : referenceAnalysis?.platform === 'instagram' || referenceAnalysis?.platform === 'tiktok'
          ? 'Viral Reel / Short'
          : aspect.includes('16:9')
            ? 'Cinematic Edit / B-Roll'
            : 'Viral Reel / Short';

  const keyframes = referenceAnalysis?.keyframes || [];
  const timelineBlock = keyframes.length
    ? keyframes
        .map(
          (kf) =>
            `- Shot ${kf.index} (${kf.timeLabel}): Match reference framing, subject action, camera move, and lighting transition.`,
        )
        .join('\n')
    : `- Shot 1 (0:00): Opening hook establishing framing, palette, and motion.\n- Shot 2 (mid): Main action, kinetic text/graphics, and camera movement.\n- Shot 3 (${duration}): Closing beat, hero frame hold, and clean outro transition.`;

  const extra = customPrompt?.trim() ? `\n- Custom Direction: ${customPrompt.trim()}` : '';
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

  return [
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
