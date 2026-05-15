import ffmpeg from 'fluent-ffmpeg'
import ffmpegStatic from 'ffmpeg-static'
import { mkdirSync } from 'fs'

ffmpeg.setFfmpegPath(ffmpegStatic)

const videos = [
  {
    input: 'public/videos/gengar-home-1.mp4',
    output: 'public/images/gengar-home/poster-1.jpg',
    dir: 'public/images/gengar-home',
  },
  {
    input: 'public/videos/gengar-home-2.mp4',
    output: 'public/images/gengar-home/poster-2.jpg',
    dir: 'public/images/gengar-home',
  },
  {
    input: 'public/videos/miko-studio-1.mp4',
    output: 'public/images/miko-studio/poster-1.jpg',
    dir: 'public/images/miko-studio',
  },
  {
    input: 'public/videos/miko-studio-2.mp4',
    output: 'public/images/miko-studio/poster-2.jpg',
    dir: 'public/images/miko-studio',
  },
]

for (const v of videos) {
  mkdirSync(v.dir, { recursive: true })
  await new Promise((resolve, reject) => {
    ffmpeg(v.input)
      .screenshots({ timestamps: ['00:00:01'], filename: v.output.split('/').pop(), folder: v.dir })
      .on('end', () => { console.log(`✓ ${v.output}`); resolve() })
      .on('error', reject)
  })
}
