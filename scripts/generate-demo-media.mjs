import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(process.cwd(), 'public', 'media')
const THUMBS_DIR = path.join(ROOT, 'thumbnails')

const VIDEO_SCENES = [
  { id: 'cozy-fireplace-hearth', category: 'cozy', format: 'mp4', c0: '0x1c0f0a', c1: '0xb83232', c2: '0xd9b66f', speed: '0.7' },
  { id: 'cozy-pine-tree-glow', category: 'cozy', format: 'webm', c0: '0x0c1b16', c1: '0x164b36', c2: '0xd9b66f', speed: '0.5' },
  { id: 'cozy-candlelight-window', category: 'cozy', format: 'mp4', c0: '0x101827', c1: '0xd9b66f', c2: '0xb83232', speed: '0.4' },

  { id: 'villages-alpine-lights', category: 'villages', format: 'mp4', c0: '0x0f172a', c1: '0x1e3a5f', c2: '0xd9b66f', speed: '0.35' },
  { id: 'villages-snowy-square', category: 'villages', format: 'webm', c0: '0x101827', c1: '0x164b36', c2: '0xf5f2ea', speed: '0.45' },
  { id: 'villages-lantern-street', category: 'villages', format: 'mp4', c0: '0x161b2e', c1: '0xd9b66f', c2: '0xb83232', speed: '0.55' },

  { id: 'santa-midnight-sleigh', category: 'santa', format: 'mp4', c0: '0x0b1324', c1: '0xb83232', c2: '0xd9b66f', speed: '0.6' },
  { id: 'santa-reindeer-aurora', category: 'santa', format: 'webm', c0: '0x0d1b2a', c1: '0x164b36', c2: '0x38bdf8', speed: '0.5' },

  { id: 'decorations-golden-ornaments', category: 'decorations', format: 'mp4', c0: '0x18141c', c1: '0xd9b66f', c2: '0xb83232', speed: '0.4' },
  { id: 'decorations-bokeh-garland', category: 'decorations', format: 'webm', c0: '0x141923', c1: '0xd9b66f', c2: '0xf5f2ea', speed: '0.65' },

  { id: 'winter-silent-snowfall', category: 'winter', format: 'mp4', c0: '0x0c1626', c1: '0x1e3a5f', c2: '0xf5f2ea', speed: '0.3' },
  { id: 'winter-northern-lights', category: 'winter', format: 'webm', c0: '0x09191f', c1: '0x164b36', c2: '0x38bdf8', speed: '0.55' },
  { id: 'winter-frozen-lake', category: 'winter', format: 'mp4', c0: '0x0f172a', c1: '0x334155', c2: '0xe2e8f0', speed: '0.35' },

  { id: 'traditional-star-of-bethlehem', category: 'traditional', format: 'mp4', c0: '0x0a1220', c1: '0xd9b66f', c2: '0xf5f2ea', speed: '0.4' },
  { id: 'traditional-nativity-glow', category: 'traditional', format: 'webm', c0: '0x141824', c1: '0x164b36', c2: '0xd9b66f', speed: '0.45' },
  { id: 'traditional-sacred-candles', category: 'traditional', format: 'mp4', c0: '0x171115', c1: '0xb83232', c2: '0xd9b66f', speed: '0.5' },
]

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  }
}

function makeLottieAnimation(id, primaryHex, secondaryHex) {
  const c1 = hexToRgb(primaryHex)
  const c2 = hexToRgb(secondaryHex)
  const n1 = [+(c1.r / 255).toFixed(3), +(c1.g / 255).toFixed(3), +(c1.b / 255).toFixed(3), 1]
  const n2 = [+(c2.r / 255).toFixed(3), +(c2.g / 255).toFixed(3), +(c2.b / 255).toFixed(3), 1]

  return {
    v: '5.9.0',
    fr: 30,
    ip: 0,
    op: 150,
    w: 1920,
    h: 1080,
    nm: id,
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'Halo',
        sr: 1,
        ks: {
          o: { a: 1, k: [{ t: 0, s: [40] }, { t: 75, s: [85] }, { t: 150, s: [40] }] },
          r: { a: 1, k: [{ t: 0, s: [0] }, { t: 150, s: [360] }] },
          p: { a: 0, k: [960, 540, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 1, k: [{ t: 0, s: [90, 90, 100] }, { t: 75, s: [112, 112, 100] }, { t: 150, s: [90, 90, 100] }] },
        },
        shapes: [
          {
            ty: 'sr',
            sy: 1,
            d: 1,
            pt: { a: 0, k: 8 },
            p: { a: 0, k: [0, 0] },
            r: { a: 0, k: 0 },
            ir: { a: 0, k: 130 },
            is: { a: 0, k: 0 },
            or: { a: 0, k: 270 },
            os: { a: 0, k: 0 },
            nm: 'Star',
          },
          { ty: 'fl', c: { a: 0, k: n1 }, o: { a: 0, k: 100 }, nm: 'Fill' },
        ],
        ip: 0,
        op: 150,
        st: 0,
      },
      {
        ddd: 0,
        ind: 2,
        ty: 4,
        nm: 'OrnamentRing',
        sr: 1,
        ks: {
          o: { a: 0, k: 90 },
          r: { a: 1, k: [{ t: 0, s: [0] }, { t: 150, s: [-180] }] },
          p: { a: 0, k: [960, 540, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] },
        },
        shapes: [
          { ty: 'el', d: 1, s: { a: 0, k: [420, 420] }, p: { a: 0, k: [0, 0] }, nm: 'Ring' },
          {
            ty: 'st',
            c: { a: 0, k: n2 },
            o: { a: 0, k: 100 },
            w: { a: 0, k: 14 },
            d: [{ n: 'd', nm: 'dash', v: { a: 0, k: 24 } }, { n: 'g', nm: 'gap', v: { a: 0, k: 18 } }],
            nm: 'Stroke',
          },
        ],
        ip: 0,
        op: 150,
        st: 0,
      },
    ],
  }
}

fs.mkdirSync(THUMBS_DIR, { recursive: true })

for (const scene of VIDEO_SCENES) {
  const outDir = path.join(ROOT, 'scenes', scene.category)
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, `${scene.id}.${scene.format}`)
  const thumbPath = path.join(THUMBS_DIR, `${scene.id}.jpg`)

  if (!fs.existsSync(outPath)) {
    console.log(`Generating ${scene.id}.${scene.format}...`)
    const codecArgs =
      scene.format === 'mp4'
        ? ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '26', '-movflags', '+faststart']
        : ['-c:v', 'libvpx', '-b:v', '800k', '-deadline', 'realtime', '-cpu-used', '8']

    // Fast animated gradient + vignette
    const inputSource = `gradients=s=1280x720:r=24:d=5:n=3:c0=${scene.c0}:c1=${scene.c1}:c2=${scene.c2}:speed=${scene.speed}:type=radial`
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-f',
        'lavfi',
        '-i',
        inputSource,
        '-vf',
        'vignette=PI/4,format=yuv420p',
        ...codecArgs,
        '-an',
        outPath,
      ],
      { stdio: 'ignore' },
    )
  }

  if (!fs.existsSync(thumbPath)) {
    execFileSync(
      'ffmpeg',
      ['-y', '-ss', '1.5', '-i', outPath, '-frames:v', '1', '-q:v', '3', thumbPath],
      { stdio: 'ignore' },
    )
  }
}

const LOTTIE_SCENES = [
  { id: 'santa-golden-gifts', category: 'santa', p: '#D9B66F', s: '#B83232', bg: '#101827' },
  { id: 'decorations-festive-wreath', category: 'decorations', p: '#164B36', s: '#D9B66F', bg: '#101827' },
]

for (const lottie of LOTTIE_SCENES) {
  const outDir = path.join(ROOT, 'scenes', lottie.category)
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, `${lottie.id}.json`)
  const thumbPath = path.join(THUMBS_DIR, `${lottie.id}.jpg`)

  fs.writeFileSync(outPath, JSON.stringify(makeLottieAnimation(lottie.id, lottie.p, lottie.s)))

  if (!fs.existsSync(thumbPath)) {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-f',
        'lavfi',
        '-i',
        `color=c=${lottie.bg}:s=1280x720:d=1`,
        '-vf',
        `drawbox=x=520:y=240:w=240:h=240:color=${lottie.p}@0.8:t=8`,
        '-frames:v',
        '1',
        thumbPath,
      ],
      { stdio: 'ignore' },
    )
  }
}

console.log('All 18 demo scenes and thumbnails generated successfully!')
