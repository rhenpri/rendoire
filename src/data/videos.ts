// Short explainers, made in the video studio and copied in by its export script,
// which also writes videos.json (length and transcript).
import data from './videos.json';
import type { Flow } from './ai';

export interface Video {
  title: string;
  seconds: number;
  lines: string[];
}
export const videos = data as Record<string, Video>;
export const clock = (s: number) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;

/** Glossary term to video. */
export const termVideo: Record<string, string> = {
  'Machine learning': 'machine-learning',
  'Neural network': 'neural-network',
  'Deep learning': 'deep-learning',
  'Foundation model': 'foundation-model',
  'Large language model (LLM)': 'llm',
  Hallucination: 'hallucination',
  Multimodal: 'multimodal',
  Transformer: 'transformer',
  Token: 'token',
  Embedding: 'embedding',
  'Context window': 'context-window',
  'Training vs inference': 'training-vs-inference',
  'Fine-tuning': 'fine-tuning',
  RAG: 'rag',
  Agent: 'agent',
  'Model Context Protocol (MCP)': 'mcp',
};

/** Learning path stage to video. */
export const stageVideo: Record<string, string> = {
  foundations: 'gradient-descent',
  'classic-ml': 'overfitting',
  'deep-learning': 'attention',
  production: 'drift',
};

/** The ideas behind self-hosting. `tools` names entries in self-hosting.ts. An idea needs a video, a `flow` or both. */
export const hostConcepts: { slug: string; term: string; group: 'Start here' | 'Reaching it' | 'Keeping it' | 'Building on it'; def: string; tools: string[]; flow?: Omit<Flow, 'id' | 'title'>; post?: { href: string; title: string } }[] = [
  { slug: 'self-hosting', term: 'Self-hosting', group: 'Start here', def: 'Running the apps you rely on, on a computer you own.', tools: [] },
  { slug: 'containers', term: 'Containers', group: 'Start here', def: 'An app packed up with everything it needs, so it runs the same anywhere and stays out of the way of the others.', tools: ['Docker'] },
  { slug: 'virtual-machines', term: 'Virtual machines', group: 'Start here', def: 'One real computer split into several, each with its own operating system.', tools: ['Proxmox VE'] },
  { slug: 'dns', term: 'DNS', group: 'Reaching it', def: 'The lookup that turns a name you can remember into an address a computer can use. Run your own and you can block adverts for the whole house.', tools: ['AdGuard Home', 'Pi-hole'] },
  { slug: 'nat', term: 'NAT', group: 'Reaching it', def: 'How a whole house shares one public address, and why nothing outside can reach in unless you ask it to.', tools: [] },
  { slug: 'wireguard', term: 'WireGuard', group: 'Reaching it', def: 'A private, encrypted tunnel between two devices, built on a pair of keys at each end.', tools: ['WireGuard'] },
  { slug: 'tailscale', term: 'How Tailscale works', group: 'Reaching it', def: 'A mesh VPN: your devices find each other from behind their routers, then talk directly.', tools: ['Tailscale', 'WireGuard'] },
  { slug: 'reverse-proxy', term: 'Reverse proxy', group: 'Reaching it', def: 'One front door for all your apps. It sends each request to the right one and handles the padlock.', tools: ['Caddy', 'Nginx Proxy Manager'] },
  { slug: 'backups', term: 'Backups', group: 'Keeping it', def: 'Separate copies you can go back to: three of them, on two kinds of storage, with one somewhere else.', tools: ['Restic'] },
  { slug: 'local-ai', term: 'Local AI', group: 'Keeping it', def: 'A language model running on your own machine. What you type never leaves it.', tools: ['Ollama'] },
  {
    slug: 'one-server-many-screens', term: 'One server, many screens', group: 'Building on it',
    def: 'A small server does the work once, and every screen you own just shows the result. That is how an old tablet or e-reader gets a second life.',
    tools: ['Home Assistant', 'Tailscale', 'KOReader'],
    flow: {
      columns: [
        [{ id: 'src', label: 'Sources', sub: 'weather, calendar, buses' }],
        [{ id: 'srv', label: 'Your server', sub: 'fetches and tidies' }],
        [{ id: 'net', label: 'Private network', sub: 'your devices only' }],
        [{ id: 'tab', label: 'Tablet', sub: 'a dashboard' }, { id: 'ink', label: 'E-reader', sub: 'a daily page' }, { id: 'tv', label: 'TV', sub: 'a home screen' }],
      ],
      steps: [
        { focus: ['src', 'srv'], caption: 'The server collects what you care about and tidies it into one simple format. Any passwords or keys stay there.' },
        { focus: ['net'], caption: 'A private network lets your own devices reach it, at home or away, without opening it to the internet.' },
        { focus: ['tab', 'ink', 'tv'], caption: 'Each screen gets a page that suits it. They only display things, so even very old hardware copes.' },
      ],
    },
    post: { href: '/blog/some-apps-should-only-have-one-user/', title: 'Some Apps Should Only Have One User' },
  },
];
