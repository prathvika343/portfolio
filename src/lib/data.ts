export const data = {
  name: "Prathvika Shetty",
  role: "Frontend Developer",
  email: "prathvikashetty03@gmail.com",
  phone: "8861012705",
  location: "Bangalore, India",
  linkedin: "https://www.linkedin.com/in/prathvika-shetty-1820a7279",
  github: "https://github.com/prathvika-shetty",

  about: `Frontend Developer with 2+ years of experience building responsive 
  and high-performance web applications using React, Next.js, and TypeScript. 
  Passionate about clean UI, scalable architecture, and seamless user experiences.`,

  skills: {
    frontend: ["React.js", "Next.js", "TypeScript", "JavaScript"],
    styling: ["Tailwind CSS", "Sass", "CSS Modules"],
    tools: ["Git", "Webpack", "Figma", "Strapi"],
    backend: ["REST APIs", "Axios"],
  },

  projects: [
    {
      title: "Discovery Village",
      desc: "Resort booking platform with SSR, CMS integration, and animations.",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      live: "https://www.discoveryvillage.in/",
    },
    {
      title: "Newbert.ai",
      desc: "AI-powered learning platform with analytics and test system.",
      tech: ["Next.js", "React", "Ant Design"],
      live: "https://newbert.ai/signup",
    },
    {
      title: "Booknow.health Admin",
      desc: "Healthcare admin dashboard with role-based access.",
      tech: ["Next.js", "MUI", "Tailwind"],
    },
    {
      title: "Bhima Gold E-commerce",
      desc: "Full-scale jewelry e-commerce platform with checkout system.",
      tech: ["Next.js", "JavaScript", "AWS Cognito"],
      live: "https://www.bhimagold.com/",
    },
  ],
} as const;

