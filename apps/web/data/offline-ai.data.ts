// Offline AI: AI that runs entirely on the client's own hardware, with no internet connection and no cloud API.
// Shown on the homepage (components/home/OfflineAI.tsx) and at /services/offline-ai.
// Keep every line to what we build; no client names or numbers here unless the client has agreed to them.

export const offlineAI = {
  kicker: 'Offline AI',
  title: 'AI that works with the internet switched off.',
  lead:
    'We engineer AI that runs entirely on your own hardware: your servers, laptops or edge devices. No cloud API, no internet connection, and not a single byte of your data leaving the building.',
  forWho:
    'Built for businesses, government, defence and healthcare: anywhere data, privacy and control matter, or the network cannot be relied on.',

  /** What we build. */
  capabilities: [
    {
      icon: '🤖',
      title: 'Private agentic AI',
      description: 'Assistants that plan, search, calculate and act, not just chat, on open-weight models running on your own servers.',
    },
    {
      icon: '📚',
      title: 'Answers from your documents',
      description: 'Source-backed answers across your manuals, policies and records. The index, the model and the answers all stay on-site.',
    },
    {
      icon: '✅',
      title: 'Answers you can check',
      description: 'Code-based calculations, claims verified by a second model, and a report card for accuracy, tokens and cost.',
    },
    {
      icon: '🔒',
      title: 'Governed, deployed your way',
      description: 'Guardrails, admin controls and audit logs, installed inside your own infrastructure: fully offline or hybrid.',
    },
  ],

  /** Why teams choose it. */
  reasons: [
    { title: 'Your data stays put', description: 'Nothing is sent to a third-party AI provider. Ever.' },
    { title: 'No per-token bills', description: 'Run as much as you like on hardware you own.' },
    { title: 'Works without internet', description: 'Field sites, secure rooms and outages are no problem.' },
    { title: 'Fast, predictable answers', description: 'No network round trips and no shared cloud queue.' },
  ],

  /** How a project runs. */
  steps: [
    { title: 'Assess', description: 'Your use case, data, security rules and the hardware you have or can get.' },
    { title: 'Choose & tune', description: 'Pick an open-weight model, then fit it to your data and slim it to run fast on your machines.' },
    { title: 'Build', description: 'The agents, document search and controls around it, with your sign-in and access rules.' },
    { title: 'Install & hand over', description: 'Deployed on your premises, offline, with docs, training and support for your team.' },
  ],

  technologies: [
    'Open-weight LLMs (Llama, Mistral, Qwen, Gemma)',
    'Ollama',
    'llama.cpp',
    'vLLM',
    'Local vector search',
    'Quantisation (GGUF, INT4/INT8)',
    'MCP integrations',
    'Docker & on-prem Kubernetes',
  ],
}
