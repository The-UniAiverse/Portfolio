// Orbi's knowledge: built from the same data files that render the website, so whatever the site says,
// Orbi says, and nothing else. Update the website data and Orbi picks it up on the next deploy.
// Prices are deliberately absent: Orbi sends fee questions to the team (see lib/orbi/prompt.ts).

import { tracks, levels, courseHref, levelPromise } from '@/data/training.data'
import { academy } from '@/data/academy.data'
import { jobReadySteps, programFaq, programs, startFrom } from '@/data/programs.data'
import { offerings } from '@/data/offerings.data'
import { servicePages } from '@/data/service-pages.data'
import { offlineAI } from '@/data/offline-ai.data'
import { videoSeries, playlistUrl, CHANNEL_URL } from '@/data/demos.data'
import { placements } from '@/data/placements.data'
import { featured, projects } from '@/data/clients.data'
import { prototypes, PROTOTYPE_NOTE } from '@/data/labs.data'
import { tools } from '@/data/tools.data'
import { contactInfo, office, officeDirectionsUrl } from '@/data/contact.data'
import { socialLinks } from '@/data/social.data'

const lines = (items: string[]) => items.map((i) => `- ${i}`).join('\n')

function courses(): string {
  const levelKey = (Object.entries(levels) as [string, { label: string; short: string }][])
    .map(([n, l]) => `${l.short} ${l.label}: ${levelPromise[Number(n) as keyof typeof levelPromise]}`)
  const byTrack = tracks.map((t) => {
    const list = t.courses.map(
      (c) => `  - ${c.title}${c.detail ? ` (${c.detail})` : ''}, ${levels[c.level].short}, ${c.duration} → ${courseHref(c.id)}`,
    )
    return `- ${t.icon} ${t.label}, for ${t.audience}\n${list.join('\n')}`
  })
  return `Levels:\n${lines(levelKey)}\n\nTeam training tracks and courses, for companies (title, level, duration → page):\n${byTrack.join('\n')}`
}

function jobReadyPrograms(): string {
  const list = programs.map((p) =>
    `- ${p.title} → /academy/${p.id}. Job: ${p.role}. ${p.promise} Start from: ${startFrom[p.startFrom].text}.${p.duration ? ` Duration: ${p.duration}.` : ' Duration: shared with the syllabus (do not guess it).'} Key skills: ${p.skills.slice(0, 8).join(', ')}.`,
  )
  return [
    'Job-ready programs for individuals (students, freshers, career switchers, developers). These are what the Academy mainly offers to individuals:',
    ...list,
    `Every program includes: ${jobReadySteps.map((s) => s.title.toLowerCase()).join(', ')}. Never promise a job or a placement rate.`,
  ].join('\n')
}

function placementSummary(): string {
  const real = placements.filter((p) => !p.sample)
  if (!real.length) return 'No placements are published yet.'
  const programmes = [...new Set(real.map((p) => p.program).filter(Boolean))]
  return [
    `${real.length} learners placed so far${programmes.length ? `, all enrolled in the ${programmes.join(', ')} programme` : ''}.`,
    `The highest package so far is ₹${Math.max(...real.map((p) => p.packageLpa))} LPA.`,
    'Do not name individual learners; point to /academy where their stories are shown.',
  ].join(' ')
}

function services(): string {
  const main = offerings.map(
    (o) =>
      `### ${o.title}: ${o.tagline}\n${o.summary}\nIncludes:\n${lines(o.includes)}\nFor: ${o.forWho}\nOverview: /services#${o.id}\nPages: ${o.links
        .map((l) => `${l.label} → ${l.href}`)
        .join('; ')}`,
  )
  const detail = servicePages.map((p) => `- ${p.title} → /services/${p.slug}: ${p.description}`)
  return `${main.join('\n\n')}\n\nService pages:\n${detail.join('\n')}`
}

function offline(): string {
  return [
    `${offlineAI.title} ${offlineAI.lead}`,
    offlineAI.forWho,
    `What we build:\n${lines(offlineAI.capabilities.map((c) => `${c.title}: ${c.description}`))}`,
    `Why teams choose it:\n${lines(offlineAI.reasons.map((r) => `${r.title}: ${r.description}`))}`,
    `How a project runs:\n${lines(offlineAI.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.description}`))}`,
    `Built with: ${offlineAI.technologies.join(', ')}.`,
    'Service page: /services/offline-ai. Our own offline AI prototype, GuideMe: /labs/guideme.',
  ].join('\n')
}

function demos(): string {
  const series = videoSeries.map(
    (s) =>
      `- ${s.title} (${s.format === 'short' ? 'Shorts' : 'videos'}): ${s.blurb} Playlist: ${playlistUrl(s.playlistId)}\n${s.videos
        .map((v) => `  - ${v.title}`)
        .join('\n')}`,
  )
  return `Prototype demo videos are on /labs; the AI Insights and AI Evolution shorts are on /videos. YouTube channel: ${CHANNEL_URL}\n${series.join('\n')}`
}

function work(): string {
  const items = [featured, ...projects].map((p) => {
    const base = `${p.client} (${p.sector}${p.place ? `, ${p.place}` : ''}): ${p.title}`
    if (!p.ai) return base
    const res = p.ai.results.map((r) => `${r.value} ${r.label}`).join(', ')
    return `${base}. Also: ${p.ai.title} (${p.ai.kind}). ${p.ai.summary} Results: ${res}.`
  })
  return lines(items) + '\nAll client projects and results: /clients'
}

function labs(): string {
  const items = prototypes.map(
    (p) => `${p.name}${p.version ? ` ${p.version}` : ''} (PROTOTYPE): ${p.tagline}. ${p.summary}${p.page ? ` Page: ${p.page}` : ''}`,
  )
  return [
    `Labs (/labs) shows our in-house prototypes and free tools. ${PROTOTYPE_NOTE}`,
    'These are prototypes, NOT products for sale: never offer to sell, license, install or give access to them, and never quote availability. If someone wants one, offer to build something like it for their organisation (Offline AI service, /services/offline-ai) and point them to the contact form.',
    lines(items),
  ].join('\n')
}

function contact(): string {
  const info = contactInfo.map((c) => `${c.title}: ${c.details.join(' ')}`)
  return [
    ...info,
    `Directions: ${officeDirectionsUrl}`,
    `Google Maps listing: ${office.profileUrl}`,
    'Contact form: /#contact (pick the topic, the team replies by email).',
    `Social: ${socialLinks.map((s) => `${s.name} ${s.href}`).join(', ')}`,
  ].join('\n')
}

/** The full knowledge pack, as plain text for the system prompt. Built once per server instance. */
export const ORBI_KNOWLEDGE = `
## About uniAiverse
uniAiverse is an AI company in Pune, India. Three services, in this order: Consultancy (we advise on AI projects), Academy (job-ready programs for individuals, and AI courses for company teams) and Engineering (we build AI products and apps). Website: https://uniaiverse.ai

## Services
${services()}

## Offline AI
${offline()}

## Academy (training)
${academy.hero.lead}
Academy page: /academy. Training for company teams: /academy/teams.

${jobReadyPrograms()}

Program FAQ:
${programFaq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n')}

Team training (for companies). ${academy.teams.lead}

${courses()}

Team training FAQ:
${academy.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n')}

Placements: ${placementSummary()}

## Videos
${demos()}

## Clients
${work()}

## Labs (prototypes)
${labs()}

## Free AI tools (on /labs#tools, each at its own page)
${lines(tools.map((t) => `${t.title} → /tools/${t.slug}: ${t.description}`))}

## Contact
${contact()}
`.trim()
