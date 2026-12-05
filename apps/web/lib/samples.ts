// Sample (placeholder) content such as stock learner photos and example placements is shown in local
// development and on Vercel preview deployments, and never on the production site.
// To show samples somewhere else on purpose, set SHOW_SAMPLE_CONTENT=true.

export function showSamples(): boolean {
  if (process.env.SHOW_SAMPLE_CONTENT === 'true') return true
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV !== 'production'
  return process.env.NODE_ENV !== 'production'
}
