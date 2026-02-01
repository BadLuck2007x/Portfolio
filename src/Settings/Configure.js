import { Code } from "lucide-react";
import ProjectManager from "../ProjectStore/Logic/Projects";

const bestProjects =
  ProjectManager.length <= 3
    ? ProjectManager
    : ProjectManager.filter((project) => project.featured).slice(0, 3);

const CONFIG = {
  personal: {
    name: "Arpan",
    surname: "Biswas",
    nickname: "Bad Luck",
    title: "Class 12 Student • Aspiring Full-Stack & Mobile Developer",
    location: "West Bengal, India",
    email: "arpanbiswas2007x@gmail.com",
    resume: "https://badluck2007x.github.io/Portfolio/resume.pdf",
    avatar: "Avatar.webp",
    bio: "I am a Class 12 student passionate about learning programming, building web and mobile apps, and exploring new technologies. I enjoy experimenting with projects, improving problem solving skills, and learning tools like Python, JavaScript, React, and Kotlin.",
    social: {
      github: "https://github.com/BadLuck2007x",
      linkedin: "https://www.linkedin.com/in/arpan-biswas-88434b360/",
      email: "mailto:arpanbiswas2007x@gmail.com",
    },
  },
  navItems: ["Home", "Skills", "Projects", "Contact"],
  experience: [
    {
      company: "Personal Projects",
      position: "Independent Developer",
      period: "2023 - Present",
      location: "Remote",
      achievements: [
        "Developed multiple personal projects using Django, React, and Kotlin Compose.",
        "Gained hands-on experience with backend APIs, frontend UI/UX, and mobile app architecture.",
        "Improved skills in full-stack development and cross-platform integration.",
      ],
      technologies: ["React", "Tailwind CSS"],
      icon: Code,
    },
  ],
  projects: bestProjects,
  bolg: {
    url: "",
  },
};

export { CONFIG };
