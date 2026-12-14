/** Founder details supplied and approved for the ElevateX site. */
export const founder = {
  name: 'Hamid',
  fullName: 'Muhammad Hamid',
  role: 'Founder, ElevateX',
  portfolioUrl: 'https://itshamid.com/',
  heading: ['Built with taste.', 'Backed by execution.'],
  introduction:
    'ElevateX is built around a simple idea: combine thoughtful design, practical engineering, and AI systems that solve real business problems.',
  statement:
    'I work across web development, AI automation, and digital systems — turning ideas into polished, usable experiences.',
  capabilities: ['Web Development', 'AI Automation', 'AI Chatbots'],
  image: {
    alt: 'Hamid, founder of ElevateX',
    width: 840,
    height: 980,
    sources: {
      avif: [
        { path: '/images/founder/hamid-founder-480.avif', width: 480 },
        { path: '/images/founder/hamid-founder-840.avif', width: 840 },
      ],
      webp: [
        { path: '/images/founder/hamid-founder-480.webp', width: 480 },
        { path: '/images/founder/hamid-founder-840.webp', width: 840 },
      ],
    },
  },
} as const;
