// Copy for the Academy pages (app/academy). Programs for individuals: data/programs.data.ts.
// Team course facts come from data/training.data.ts (the brochure); the comparison and FAQ below are for teams.
// placements come from data/placements.data.ts. Keep claims here to what the brochure and the team can stand behind.

export const academy = {
  name: 'uniAiverse Academy',
  /** /academy: job-ready programs for individuals (data/programs.data.ts). */
  hero: {
    kicker: 'uniAiverse Academy · Job-ready programs',
    title: ['Learn it. Build it.', 'Get hired.'],
    lead:
      'Seven job-ready programs taught by engineers who build software and AI for clients. You finish with deployed projects, mentor-reviewed code and interview practice: proof that you can do the job.',
  },
  /** /academy/teams: corporate training (data/training.data.ts). */
  teams: {
    kicker: 'uniAiverse Academy · For teams',
    title: ['Train every role,', 'from boardroom to build.'],
    lead:
      'Role-based AI courses for companies, customised to your documents and workflows before day one. Onsite in Pune, at your office or virtual.',
  },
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
  /** FAQ for team training (/academy/teams and the team course pages). */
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
