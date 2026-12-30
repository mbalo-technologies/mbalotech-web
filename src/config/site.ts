export const site = {
  name: "Mbalo Technologies",
  tagline: "Engineering Ideas Into Reality.",
  title: "Mbalo Technologies | Engineering Ideas Into Reality",
  description:
    "Mbalo Technologies is an independent software engineering initiative exploring backend systems, financial technology, systems programming, and modern software development.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mbalotech.co.za").replace(/\/$/, ""),
  domain: "mbalotech.co.za",
  founder: "Odwa Mbalo",
  location: "Cape Town, South Africa",
  github: { org: "mbalo-technologies", url: "https://github.com/mbalo-technologies" },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Engineering", href: "/engineering" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const principles = [
  {
    title: "Understand the Fundamentals",
    body: "Build a strong understanding of the systems and technologies we use.",
  },
  {
    title: "Engineer for Simplicity",
    body: "Prefer clear, maintainable solutions over unnecessary complexity.",
  },
  {
    title: "Design for Reliability",
    body: "Build systems that behave predictably and handle failures gracefully.",
  },
  {
    title: "Measure Performance",
    body: "Make performance decisions based on evidence and practical measurement.",
  },
  {
    title: "Test Critical Behaviour",
    body: "Validate correctness through meaningful and reliable testing.",
  },
  {
    title: "Document Decisions",
    body: "Capture important architectural decisions and engineering trade-offs.",
  },
  {
    title: "Learn Through Experimentation",
    body: "Continuously improve through research, exploration, and practical development.",
  },
] as const;

export const values = [
  {
    title: "Engineering Excellence",
    body: "Prioritize correctness, performance, and maintainability.",
  },
  {
    title: "Innovation",
    body: "Explore new technologies and challenge conventional approaches.",
  },
  {
    title: "Reliability",
    body: "Build dependable systems through disciplined engineering.",
  },
  {
    title: "Continuous Learning",
    body: "Improve through research, experimentation, and practical development.",
  },
  {
    title: "Simplicity",
    body: "Prefer clear, elegant solutions over unnecessary complexity.",
  },
  {
    title: "Ownership",
    body: "Take responsibility for the quality and long-term sustainability of our work.",
  },
] as const;
