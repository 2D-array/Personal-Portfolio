import {
  RiFacebookBoxFill,
  RiGithubFill,
  RiLinkedinFill,
} from "@remixicon/react";

export const navItems = [
  {
    id: 1,
    label: "Home",
    href: "#home",
  },
  {
    id: 2,
    label: "About me",
    href: "#about",
  },
  {
    id: 3,
    label: "Resume",
    href: "https://drive.google.com/file/d/1HOs-SZfAlpEJXk5AhyZFwuaWx-B7ZyR2/view?usp=sharing",
  },
  {
    id: 4,
    label: "Projects",
    href: "#projects",
  },
  {
    id: 5,
    label: "Contact",
    href: "#contact",
  },
];

export const heroIcons = [
  {
    id: 1,
    icon: RiLinkedinFill,
    href: "https://www.linkedin.com/in/aditya-upadhyay-dev/",
  },
  {
    id: 2,
    icon: RiGithubFill,
    href: "https://github.com/2D-array",
  },
];

export const aboutItems = [
  {
    id: 1,
    label: "GoLang & MERN Stack Development",
  },
  {
    id: 2,
    label: "JavaScript (ES6+), Python, C++, SQL",
  },
  {
    id: 3,
    label: "RESTful APIs & Microservices Architecture",
  },
  {
    id: 4,
    label: "Docker, Kubernetes & CI/CD Pipelines",
  },
  {
    id: 5,
    label: "Cloud Platforms (Azure, AWS, GCP)",
  },
  {
    id: 6,
    label: "MongoDB, Express.js, React.js, Node.js",
  },
  {
    id: 7,
    label: "Redis Caching & Database Optimization",
  },
  {
    id: 8,
    label: "Machine Learning & Data Analysis",
  },
];

export const ResumeItems = [
  {
    id: 1,
    title: "Experience & Training",
    list: [
      {
        role: "Summer Training – .NET MVC Framework",
        label: "Mecatredz Technology",
        time: "Jun 2022 – Aug 2022",
        description: "Gained hands-on experience in MVC architecture and C#.NET, built CRUD web application with SQL Server integration"
      },
    ],
  },
  {
    id: 2,
    title: "Education",
    list: [
      {
        label: "Jain University, Bengaluru",
        role: "Bachelor of Technology - Computer Science",
        time: "Oct 2023 - Jun 2026",
        description: "CGPA: 8.036"
      },
      {
        label: "Hewett Polytechnic, Lucknow",
        role: "Information Technology - Diploma",
        time: "Oct 2020 - Jun 2023",
        description: "CGPA: 7.4"
      },
    ],
  },
  {
    id: 3,
    title: "Certifications & Achievements",
    list: [
      {
        role: "Defronix Certified Junior Security Professional",
        label: "Security Certification",
        time: "2023",
      },
      {
        role: "Winner - Jain Entrepreneur Fest Competition",
        label: "Jain University",
        time: "2024",
      },
      {
        role: "Supervised Machine Learning",
        label: "Coursera",
        time: "2023",
      },
      {
        role: "DSA with C++",
        label: "CodeHelp",
        time: "2023",
      },
    ],
  },
];

export const ProjectsItems = [
  {
    id: 1,
    title: "DSA Revision Buddy",
    src: "/images/portfolio-1.jpg",
    text: "Chrome Extension for productivity that assists users in revising Data Structures and Algorithms. Built with React.js frontend, Node.js/Express backend, and Firebase integration for authentication and real-time database.",
    technologies: ["React.js", "Node.js", "Express", "Firebase", "Chrome API"],
    github: "https://github.com/2D-array",
    demo: "https://chromewebstore.google.com/detail/dsa-revision-buddy/feecobjobnakjgpghjfnkpbnfhpehkah",
  },
  {
    id: 2,
    title: "Chatty - Real-Time Chat App",
    src: "/images/portfolio-2.png",
    text: "Real-time chat application supporting one-to-one messaging with live updates using Socket.io. Features scalable backend with Node.js/Express and responsive React.js frontend with MongoDB integration.",
    technologies: ["React.js", "Node.js", "Socket.io", "MongoDB", "Express"],
    github: "https://github.com/2D-array/chatapp",
    demo: "https://github.com/2D-array/chatapp",
  },
  {
    id: 3,
    title: "Lung Disease Recovery Prediction",
    src: "/images/portfolio-3.png",
    text: "ML pipeline in Python to predict lung disease recovery from 5,200+ patient records. Implemented feature engineering, trained multiple models (Logistic Regression, XGBoost), and deployed with Streamlit.",
    technologies: ["Python", "Scikit-learn", "Streamlit", "FastAPI", "XGBoost"],
    github: "https://github.com/2D-array",
    demo: "https://lung-disease-recovery-prediction-day7.streamlit.app/",
  },
  {
    id: 4,
    title: "Full Stack Portfolio",
    src: "/images/portfolio-4.png",
    text: "Modern, responsive portfolio website showcasing full-stack development skills. Built with React.js, featuring smooth animations, interactive UI components, and modern design principles.",
    technologies: ["React.js", "Tailwind CSS", "Framer Motion", "JavaScript"],
    github: "https://github.com/2D-array",
    demo: "#home",
  },
];

export const contactItems = [
  {
    id: 1,
    label: "Email:",
    link: "dhruvup444@gmail.com",
    href: "mailto:dhruvup444@gmail.com",
  },
  {
    id: 2,
    label: "Location:",
    link: "Bengaluru, Karnataka",
  },
  {
    id: 3,
    label: "LeetCode:",
    link: "2d-array",
    href: "https://leetcode.com/u/2d-array/",
  },
  {
    id: 4,
    label: "Codeforces:",
    link: "twoD_Array",
    href: "https://codeforces.com/profile/twoD_Array",
  },
];