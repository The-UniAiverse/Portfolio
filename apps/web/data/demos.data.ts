// Videos: the "products" playlist holds prototype demos (shown in Labs, the homepage and the Offline AI page);
// the Shorts series are shown at /videos. They live on YouTube and are embedded, so they cost our server nothing.
//
// The site reads each playlist's public YouTube feed every hour (lib/youtube.ts): a video added to one of these
// playlists appears on the site by itself, with its YouTube title and the start of its description.
// The videos listed below are the fallback if YouTube cannot be reached, and their summaries replace the
// description excerpt for those videos. To add a new series, create the playlist on YouTube and add it here.

export type VideoFormat = 'video' | 'short'

export interface Video {
  youtubeId: string
  title: string
  summary: string
}

export interface VideoSeries {
  id: 'products' | 'insights' | 'evolution'
  playlistId: string
  eyebrow: string
  title: string
  blurb: string
  /** 'short' for YouTube Shorts (vertical). */
  format: VideoFormat
  videos: Video[]
}

export const CHANNEL_URL = 'https://www.youtube.com/@uniAiVerseOfficial'

export const videoSeries: VideoSeries[] = [
  {
    id: 'products',
    playlistId: 'PLdX2Pbt6wcYg',
    eyebrow: 'Product demos',
    title: 'AI products & live demos',
    blurb: 'Private, agentic AI we have engineered, shown running end to end.',
    format: 'video',
    videos: [
      {
        youtubeId: '5_e7xSsJO6k',
        title: 'Offline AI: Private Agentic AI',
        summary:
          'A private agentic AI that runs inside your own infrastructure: source-backed answers from your documents, code-based calculations, multilingual, with governance and controls you configure.',
      },
      {
        youtubeId: 'NVsrg5MoV_k',
        title: 'Live Labs Pro: Private Agentic AI That Verifies Its Answers',
        summary:
          'An agentic AI that plans, searches, calculates and then checks its own claims with a second model, with an answer report card for accuracy, tokens and cost. Runs offline, in the cloud or hybrid.',
      },
    ],
  },
  {
    id: 'insights',
    playlistId: 'PLC-j2gM_feT0',
    eyebrow: 'AI Insights',
    title: 'Beyond the AI hype',
    blurb: 'Short takes on putting AI to work, past the courses and the buzzwords.',
    format: 'short',
    videos: [
      { youtubeId: '8h9bBPSsyVQ', title: 'AI Insights EP. 01 | AI Courses, Certifications… Now What?', summary: 'Courses and certificates done. Now, how do you apply AI to real problems?' },
      { youtubeId: '7_Wqk-i61wc', title: 'AI Insights EP. 02 | Beyond Automation: Responsible Agentic AI in Finance', summary: 'An agent that spots financial risk before you do, and the guardrails it needs.' },
    ],
  },
  {
    id: 'evolution',
    playlistId: 'PLQNLYEipzeuo',
    eyebrow: 'AI Evolution',
    title: 'The story of artificial intelligence',
    blurb: 'How we got here, one milestone at a time.',
    format: 'short',
    videos: [
      { youtubeId: '_M0noxTINyo', title: 'AI Evolution EP. 01 | Alan Turing: Can Machines Think? (1950)', summary: 'The question that started it all, and the Imitation Game.' },
      { youtubeId: 'SUpGFfYG-ao', title: 'AI Evolution EP. 02 | Dartmouth Conference: The Birth of AI (1956)', summary: 'The 1956 summer project that gave AI its name.' },
    ],
  },
]

/** The Offline AI demo, shown on the homepage and the Offline AI page. */
export const OFFLINE_AI_VIDEO = videoSeries[0].videos[0]

export const playlistUrl = (playlistId: string) => `https://www.youtube.com/playlist?list=${playlistId}`

/** YouTube's own thumbnails: vertical for Shorts, 1280×720 for videos. */
export const videoThumb = (youtubeId: string, format: VideoFormat = 'video') =>
  `https://i.ytimg.com/vi/${youtubeId}/${format === 'short' ? 'oardefault' : 'hq720'}.jpg`
