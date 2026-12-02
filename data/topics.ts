/**
 * The only tags a post may use. The build fails on anything else (see lib/content.ts),
 * so topics stay consolidated. To add one, add it here with a short description.
 */
export const topics = [
  { name: 'Rust', description: 'Crates, traits, benchmarks, and Rust compiled to WebAssembly.' },
  { name: 'Python', description: 'Language features, the standard library, and testing.' },
  {
    name: 'TypeScript',
    description: 'TypeScript and JavaScript, in the browser and on the server.',
  },
  {
    name: 'Web',
    description: 'Building for the browser: Next.js, HTML, APIs, and the web itself.',
  },
  { name: 'Tooling', description: 'Developer tools, shell scripts, CI, and debugging.' },
  { name: 'AI', description: 'Working with LLMs and the APIs around them.' },
  { name: 'Cloud', description: 'Google Cloud, Vercel, and serverless functions.' },
  { name: 'Finance', description: 'Portfolio allocation, simulation, and quantitative tools.' },
  { name: 'Business', description: 'Running Tincre and getting work done with everyday tools.' },
  { name: 'Life', description: 'Personal essays.' },
] as const

export type TopicName = (typeof topics)[number]['name']

export const topicNames: readonly string[] = topics.map((t) => t.name)
