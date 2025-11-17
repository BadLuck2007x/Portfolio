import {  Star, Code, Smartphone, Server, Terminal, LayoutGrid } from 'lucide-react'; 

const ProjectManager= [
    {
      title: "Personal Portfolio Website",
      description: "A professional portfolio built using React and Tailwind CSS to showcase my projects, skills, and experience.",
      image: "https://placehold.co/600x400/1e0a3f/a855f7?text=Portfolio+Website",
      technologies: ["React.js", "Tailwind CSS","Github"],
      liveUrl: "https://badluck2007x.github.io/Portfolio/",
      githubUrl: "https://github.com/BadLuck2007x/Portfolio",
      category: "Web Development",
      featured: true
    }
]

const Categories = [
  { id: 'all', name: 'All Apps', icon: LayoutGrid, color: 'from-purple-500 to-pink-500', count: ProjectManager.length },
  { id: 'featured', name: 'Featured', icon: Star, color: 'from-purple-500 to-indigo-500', count: ProjectManager.filter(p => p.featured).length },
  { id: 'Web Development', name: 'Web Apps', icon: Code, color: 'from-blue-500 to-cyan-500', count: ProjectManager.filter(p => p.category === 'Web Development').length },
  { id: 'Android Development', name: 'Android Apps', icon: Smartphone, color: 'from-green-500 to-emerald-500', count: ProjectManager.filter(p => p.category === 'Android Development').length },
  { id: 'Backend Development', name: 'Backend & APIs', icon: Server, color: 'from-orange-500 to-red-500', count: ProjectManager.filter(p => p.category === 'Backend Development').length },
  { id: 'Terminal Tools', name: 'Terminal Tools', icon: Terminal, color: 'from-yellow-500 to-amber-500', count: ProjectManager.filter(p => p.category === 'Terminal Tools').length }
];


const bestProjects = (ProjectManager.length <= 3) ? ProjectManager : ProjectManager.filter(project => project.featured).slice(0, 3);

const CONFIG = {
  personal: {
    name: "Arpan Biswas",
    title: "App Developer | Python, Django, Kotlin Compose, React Native",
    location: "West Bengal, India",
    email: "arpanbiswas2007x@gmail.com",
    resume:"https://badluck2007x.github.io/Portfolio/resume.pdf",
    avatar: "https://avatars.githubusercontent.com/u/193128647?v=4",
    bio: "I am an app developer passionate about building cross-platform mobile and web applications. I specialize in Python (Django), Kotlin (Jetpack Compose), and SQLite, focusing on developing efficient, scalable, and user-friendly software.",
    social: {
      github: "https://github.com/BadLuck2007x",
      linkedin: "https://www.linkedin.com/in/arpan-biswas-88434b360/",
      email: "mailto:arpanbiswas2007x@gmail.com"
    }
  },
  navItems: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
  skills: {
    technical: [
      { name: 'Python & Django', level: 89, category: 'Backend' },
      { name: 'Kotlin & Jetpack Compose', level: 90, category: 'Mobile' },
      { name: 'React.js & React Native', level: 70, category: 'Frontend/Mobile' },
      { name: 'Tailwind CSS', level: 85, category: 'Frontend' },
      { name: 'HTML & CSS', level: 80, category: 'Frontend' },
      { name: 'SQLite / MySQL / SQL', level: 85, category: 'Database' },
      { name: 'JavaScript', level: 78, category: 'Frontend' },
      { name: 'C (Basics)', level: 60, category: 'Programming Fundamentals' }
    ],
    soft: [
      'Problem Solving', 'Self Learning', 'Logical Thinking', 'Creativity', 'Adaptability'
    ]
  },
  experience: [
    {
      company: "Personal Projects",
      position: "Independent Developer",
      period: "2023 - Present",
      location: "Remote",
      achievements: [
        "Developed multiple personal projects using Django, React, and Kotlin Compose.",
        "Gained hands-on experience with backend APIs, frontend UI/UX, and mobile app architecture.",
        "Improved skills in full-stack development and cross-platform integration."
      ],
      technologies: ["Django", "React", "Kotlin Compose", "SQLite", "Tailwind CSS"],
      icon: Code
    }
  ],
  projects: bestProjects,
  journey: {
    experiance1: `As an aspiring app developer, I’ve built several personal projects to strengthen my understanding of mobile and web technologies. My main goal is to create fast, efficient, and modern applications for real-world use.`,
    experiance2: `I focus primarily on Python (Django) for backend development and Kotlin (Jetpack Compose) for mobile apps, while integrating React and Tailwind CSS for beautiful, responsive user interfaces.`   ,
    CompleteProjects:"10+",
    year_experiance:"1"
  }
};

export { CONFIG, ProjectManager, Categories };
