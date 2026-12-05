// Copy for the Academy pages (app/academy). Course facts come from data/training.data.ts (the brochure);
// placements come from data/placements.data.ts. Keep claims here to what the brochure and the team can stand behind.

export const academy = {
  name: 'uniAiverse Academy',
  hero: {
    kicker: 'uniAiverse Academy',
    title: ['Your next opportunity in AI', 'starts here.'],
    lead:
      'Hands-on AI courses and a 12-week mentorship cohort, taught by engineers who build AI products for a living. Real projects, honest reviews, and people who stay with you until the work speaks for itself.',
  },
  paths: [
    {
      id: 'individual',
      eyebrow: 'For you',
      title: 'Build a career in AI engineering',
      body: 'A 12-week cohort for students and professionals moving into AI. You ship a capstone, get your work audited by mentors, and leave with a verified certificate.',
      points: ['Capstone project you can demo', 'Mentor reviews and readiness audits', 'Interview preparation'],
      cta: { label: 'See the cohort', href: '/academy/genai-agentic-cohort' },
    },
    {
      id: 'team',
      eyebrow: 'For your team',
      title: 'Train every role, from boardroom to build',
      body: '25 courses in 10 tracks, customised to your documents and workflows before day one. Onsite in Pune or virtual.',
      points: ['Role-based tracks, levels L1 to L4', 'Every lab has a no-code and a code path', 'Slides, guides and demos stay with you'],
      cta: { label: 'Browse team courses', href: '/academy#courses' },
    },
  ],
  comparison: {
    us: 'uniAiverse Academy',
    them: 'A typical AI course',
    rows: [
      { topic: 'Who teaches', us: 'Engineers who build and ship AI products', them: 'Generalist trainers' },
      { topic: 'What you practise on', us: 'Your own documents and workflows', them: 'Generic sample data' },
      { topic: 'Mixed skill levels', us: 'A no-code path and a code path in every lab', them: 'One pace for everyone' },
      { topic: 'Proof of skill', us: 'Assessment with a rubric and a verified certificate', them: 'An attendance certificate' },
      { topic: 'AI costs while learning', us: 'Runs offline with zero AI keys, or live on our pool', them: 'Bring your own API bill' },
      { topic: 'After the course', us: 'Slides, guides and demos stay with you', them: 'Access ends with the course' },
    ],
  },
  faq: [
    {
      q: 'Who teaches the courses?',
      a: 'Engineers and consultants from uniAiverse: the same people who build AI products for our clients and advise them on AI projects.',
    },
    {
      q: 'Do I need to know how to code?',
      a: 'Not for the Awareness (L1) and Practitioner (L2) courses: every lab has a no-code path and a code path, so mixed rooms work. Builder (L3) and Advanced (L4) courses are hands-on engineering.',
    },
    {
      q: 'Is it online or in person?',
      a: 'Both. Courses run onsite in Pune (we also travel to teams) or virtually, in English.',
    },
    {
      q: 'Do I get a certificate?',
      a: 'Yes. Every course ends with an assessment marked against a rubric, and you receive a verified certificate.',
    },
    {
      q: 'Does the cohort guarantee a job?',
      a: 'No one honest can promise that. What the 12-week cohort does promise: a capstone you can demo, mentor reviews and audits of your work, interview preparation and a verified certificate. That is what gets people hired.',
    },
    {
      q: 'Do we need our own AI API keys?',
      a: 'No. Every course runs offline with zero AI keys, or live with a budgeted classroom AI pool that we provide.',
    },
    {
      q: 'Can you tailor a course for our company?',
      a: 'That is the default. Before delivery we bring your documents, workflows and sector into the labs, and tracks can be combined into a role-based programme with baseline and exit readiness audits.',
    },
    {
      q: 'How much does it cost?',
      a: 'Fees depend on the course, the format and the size of the group. Send an enquiry and we will reply with the schedule and a quote.',
    },
  ],
}
