export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  greeting: 'Hi, I am',
  name: 'Alex Mercer',
  role: 'AI Engineer & Full-Stack Developer',
  tagline: 'I build intelligent systems that bridge the gap between cutting-edge AI research and production-grade software.',
  cta: { primary: 'View Projects', secondary: 'Get in Touch' },
};

export const ABOUT_DATA = {
  title: 'About Me',
  description: 'With 8+ years shipping production software and 4 years specializing in AI/ML systems, I craft solutions that are both technically sophisticated and beautifully simple. From fine-tuning large language models to building real-time inference pipelines, I turn complex AI capabilities into products people love.',
  skills: [
    { category: 'AI / ML', items: ['LLM Fine-tuning', 'RAG Pipelines', 'Computer Vision', 'MLOps', 'PyTorch', 'LangChain'] },
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP'] },
    { category: 'Backend', items: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'gRPC'] },
    { category: 'Infrastructure', items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Monitoring'] },
  ],
};

export const PROJECTS_DATA = {
  title: 'Selected Work',
  subtitle: 'A collection of projects that showcase my expertise in AI systems and modern web development.',
  projects: [
    {
      id: 1,
      title: 'NeuralSearch',
      description: 'Semantic search engine powered by custom embeddings. Processes 10M+ documents with sub-100ms query latency.',
      tags: ['Python', 'FastAPI', 'Vector DB', 'React'],
      link: '#',
    },
    {
      id: 2,
      title: 'AutoPilot CMS',
      description: 'AI-powered content management system that auto-generates, translates, and optimizes content across channels.',
      tags: ['Next.js', 'GPT-4', 'PostgreSQL', 'Vercel'],
      link: '#',
    },
    {
      id: 3,
      title: 'VisionGuard',
      description: 'Real-time anomaly detection platform for manufacturing. Reduced defect escape rate by 94% using custom CV models.',
      tags: ['PyTorch', 'ONNX', 'Kafka', 'React'],
      link: '#',
    },
    {
      id: 4,
      title: 'SynthVoice',
      description: 'Voice cloning and text-to-speech platform with emotion control. Serves 50K+ API requests daily.',
      tags: ['Transformers', 'CUDA', 'FastAPI', 'AWS'],
      link: '#',
    },
  ],
};

export const EXPERIENCE_DATA = {
  title: 'Experience & Stack',
  timeline: [
    { year: '2023 - Present', role: 'Senior AI Engineer', company: 'Nexus AI', description: 'Leading development of enterprise LLM solutions and RAG architectures serving Fortune 500 clients.' },
    { year: '2021 - 2023', role: 'ML Engineer', company: 'DeepScale', description: 'Built real-time computer vision pipelines processing 1M+ frames/day for autonomous systems.' },
    { year: '2019 - 2021', role: 'Full-Stack Developer', company: 'Veritas Labs', description: 'Developed customer-facing AI products from prototype to production, growing user base to 200K+.' },
    { year: '2017 - 2019', role: 'Software Engineer', company: 'CloudForge', description: 'Core platform engineer building scalable microservices architecture handling 10K+ RPS.' },
  ],
  techStack: [
    { name: 'Python', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'React', level: 90 },
    { name: 'PyTorch', level: 85 },
    { name: 'AWS', level: 85 },
    { name: 'Docker/K8s', level: 80 },
  ],
};

export const TESTIMONIALS_DATA = {
  title: 'What People Say',
  items: [
    { name: 'Sarah Chen', role: 'CTO at Nexus AI', quote: 'Alex is the rare engineer who understands both the math behind the models and the UX that makes them accessible. A true 10x contributor.' },
    { name: 'Marcus Rivera', role: 'VP Engineering, DeepScale', quote: 'The vision pipeline Alex built is still the backbone of our product two years later. Exceptional technical depth paired with clean, maintainable code.' },
    { name: 'Elena Volkov', role: 'Product Lead, Veritas Labs', quote: "Working with Alex felt like having a co-founder. They didn't just build features — they shaped the entire product direction with their AI expertise." },
  ],
};

export const CONTACT_DATA = {
  title: 'Get in Touch',
  subtitle: 'Have a project in mind or want to collaborate? Drop me a message.',
  email: 'alex@mercer.dev',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  },
};

export const TELEGRAM_CONFIG = {
  botToken: 'YOUR_BOT_TOKEN',
  chatId: 'YOUR_CHAT_ID',
  apiUrl: 'https://api.telegram.org',
};
