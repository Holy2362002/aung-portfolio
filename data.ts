
import { PortfolioData } from './types';

export const portfolioData: PortfolioData = {
  name: "Aung Phyo Paing",
  location: "Bangkok, Thailand",
  phone: "+660902673151",
  email: "aungphyopaing046738@gmail.com",
  linkedIn: "https://www.linkedin.com/in/aung-phyo-paing-44b118358/",
  github: "https://github.com/Holy2362002",
  profileImage: "D:\\PhotoForSchool\\cvP.jpg",
  summary: "Self-motivated Full Stack Web Developer with hands-on experience building responsive, scalable, and user-centered web applications using React, React Native, Next.js, Node.js, and REST APIs. Strong foundation in HTML, CSS, and modern JavaScript with experience collaborating in remote teams to deliver high-quality digital experiences.",
  skills: [
    {
      category: "Frontend",
      skills: ["React.js", "Next.js", "React Native", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      category: "Backend & APIs",
      skills: ["Node.js", "Express", "RESTful APIs"]
    },
    {
      category: "Databases",
      skills: ["SQLite", "MySQL","Other"]
    },
    {
      category: "Tools",
      skills: ["Git", "GitHub", "AWS basics" , "Docker" , "Other"]
    },
    {
      category: "Soft Skills",
      skills: ["Communication", "Remote Collaboration", "Problem Solving"]
    }
  ],
  projects: [
    {
      title: "Social Media Application",
      role: "Full-Stack Developer",
      description: [
        "Built responsive frontend using React and React Native",
        "Integrated REST APIs with Node.js and Express",
        "Implemented authentication, posts, and comments",
        "Focused on reusable and maintainable components"
      ],
      techStack: ["React", "React Native", "Node.js", "Express", "REST API"]
    },
    {
      title: "Movie Web Application",
      role: "Frontend Developer",
      description: [
        "Developed using Next.js and React",
        "Integrated TMDb REST API",
        "Used server-side rendering for performance and SEO",
        "Built responsive UI with Tailwind CSS"
      ],
      techStack: ["Next.js", "React", "TMDb API", "Tailwind CSS"]
    },
    {
      title: "Inventory Stock Management System",
      role: "Full-Stack Project",
      description: [
        "Developed a full-stack inventory management web application for small retail shops",
        "Built frontend using React + Vite with a clean and responsive UI",
        "Developed RESTful APIs using Express.js and TypeScript",
        "Used Prisma ORM with SQLite for database operations",
        "Implemented product CRUD features",
        "Deployed frontend on Vercel and backend on Render"
      ],
      techStack: ["React", "Vite", "JavaScript", "Express.js", "TypeScript", "Prisma", "SQLite", "REST API", "Vercel", "Render"],
      link: "https://inventory-stock-management.vercel.app/"
    }
  ],
  education: "Diploma in Computer Science (I Space – Cyber Security College)",
  certifications: [
    { name: "ITPEC (IP)", year: "2024" },
    { name: "Professional Web Developer", year: "2025" }
  ],
  languages: ["English", "Burmese"],
  interests: [
    "Exploring modern frontend technologies",
    "Building personal web projects",
    "Learning cloud and deployment fundamentals",
    "Watching tech and educational content"
  ]
};
