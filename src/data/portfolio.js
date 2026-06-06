export const portfolioData = {
  personal: {
    name: "Rahul",
    title: "Full-Stack Developer & MERN Stack Specialist",
    roles: [
      "Full-Stack Developer",
      "MERN Stack Specialist",
      "Problem Solver",
      "Software Engineer"
    ],
    bio: "I am a passionate B.Tech Computer Science student and Full-Stack Developer specializing in the MERN stack. I build responsive, user-friendly web applications, design secure RESTful APIs, and solve complex algorithmic problems. I love turning ideas into functional, pixel-perfect code.",
    bioShort: "B.Tech CSE Student & Full-Stack Developer passionate about building high-performance web applications using the MERN stack.",
    email: "kaliarahul382@gmail.com",
    phone: "+91-8307420583",
    location: "Rajasthan, India",
    avatarUrl: "/assets/profile.jpg", // Profile picture from the user
    resumeUrl: "/assets/resume.pdf", // Real resume pdf
  },
  socials: {
    github: "https://github.com/Rahul1721-07",
    linkedin: "https://www.linkedin.com/in/rahul-kalia-ba9930296/",
    twitter: "",
    leetcode: "https://leetcode.com/u/Rahul_kalia/",
    medium: "",
    dribbble: ""
  },
  stats: [
    { label: "B.Tech CGPA", value: "8.4" },
    { label: "DSA Problems", value: "80+" },
    { label: "Certifications", value: "3" },
    { label: "Projects Completed", value: "5+" }
  ],
  skills: [
    {
      category: "Languages & Databases",
      items: [
        { name: "C++", level: 85 },
        { name: "C", level: 80 },
        { name: "Java", level: 75 },
        { name: "JavaScript", level: 90 },
        { name: "Python", level: 75 },
        { name: "SQL / MySQL", level: 80 },
        { name: "MongoDB", level: 85 }
      ]
    },
    {
      category: "Frontend Development",
      items: [
        { name: "HTML / CSS", level: 90 },
        { name: "React.js", level: 85 },
        { name: "TailwindCSS", level: 90 },
        { name: "Responsive Design", level: 90 }
      ]
    },
    {
      category: "Backend & Tools",
      items: [
        { name: "Node.js / Express.js", level: 85 },
        { name: "REST APIs", level: 85 },
        { name: "JWT Authentication", level: 80 },
        { name: "Git / GitHub", level: 85 },
        { name: "Postman", level: 80 },
        { name: "VS Code", level: 90 }
      ]
    }
  ],
  experience: [
    {
      role: "Full-Stack Web Developer Intern",
      company: "Regex Software Services, Jaipur, India",
      period: "June 2025 - August 2025",
      description: "Worked as a Full-Stack developer intern, building dynamic MERN stack applications, designing RESTful APIs, and implementing responsive user interfaces.",
      bullets: [
        "Developed full-stack web applications using MongoDB, Express.js, React, and Node.js.",
        "Built RESTful APIs and integrated frontend with backend services.",
        "Gained hands-on experience in responsive UI design and database management."
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Responsive Design"]
    }
  ],
  projects: [
    {
      title: "Tomato - Online Food Delivery Platform",
      description: "A full-stack food delivery application featuring a customer ordering interface, shopping cart management, order status tracking, and a comprehensive admin panel for menu administration.",
      image: "/assets/project-ecommerce.svg",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Multer", "TailwindCSS"],
      githubLink: "https://github.com/Rahul1721-07",
      liveLink: "https://github.com/Rahul1721-07",
      category: "MERN Stack",
      features: [
        "Seamless catalog navigation with category filters",
        "Interactive shopping cart with live calculations",
        "Secure user registration and persistent login state",
        "Complete admin panel to add, delete, and view menu items",
        "Dynamic order tracking and history tracking"
      ],
      challenges: "Synchronizing data validation and state management across user roles and admin pages. Resolved by decoupling MongoDB schemas, implementing secure JWT session verification, and structuring custom Express middleware."
    },
    {
      title: "Swadeshi Travels",
      description: "A travel planning & marketplace platform enabling itinerary planning, discovery of popular destinations, and a marketplace for tour operators to manage travel packages.",
      image: "/assets/project-dashboard.svg",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux"],
      githubLink: "https://github.com/Rahul1721-07",
      liveLink: "https://github.com/Rahul1721-07",
      category: "MERN Stack",
      features: [
        "Destination discovery and travel guides finder",
        "Itinerary planner for personalized scheduling",
        "Tour operators marketplace portal to list and sell trips",
        "Responsive payment gateway checkout experience"
      ],
      challenges: "Maintaining clean global state for the package builder. Solved by implementing structured Redux state slices with local storage persistence."
    },
    {
      title: "Chatify",
      description: "A real-time chat application engineering instant bidirectional communication with low-latency messaging, efficient state management, and user-friendly interface.",
      image: "/assets/project-taskflow.svg",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
      githubLink: "https://github.com/Rahul1721-07",
      liveLink: "https://github.com/Rahul1721-07",
      category: "MERN Stack",
      features: [
        "Instant bidirectional message deliveries",
        "Low-latency room configurations and updates",
        "Real-time user online/offline presence tracking",
        "Sleek and responsive chat layout"
      ],
      challenges: "Optimizing WebSocket event handlers to prevent double-rendering and manage reconnection failures. Solved by setting up unique socket event namespace listeners and clean React hooks lifecycle cleanup."
    },
    {
      title: "QuickShow",
      description: "A movie ticket booking platform with real-time movie browsing, preference-based ticket booking, and TMDB API integration.",
      image: "/assets/project-ecommerce.svg",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "TMDB API"],
      githubLink: "https://github.com/Rahul1721-07",
      liveLink: "https://github.com/Rahul1721-07",
      category: "MERN Stack",
      features: [
        "Movie search and catalog parsing powered by TMDB API",
        "Custom seating reservation interface details",
        "Smooth ticket reservation and payment simulation",
        "User booking history summary"
      ],
      challenges: "Managing high-volume API requests under slow connectivity conditions. Resolved by integrating React query caching and skeleton UI state placeholders to optimize perceived performance."
    },
    {
      title: "WeatherNow Checking App",
      description: "A real-time weather monitoring application featuring custom weather animations (rain, snow, heat shimmer), light/dark mode, and user authentication.",
      image: "/assets/project-dashboard.svg",
      tags: ["React.js", "TailwindCSS", "OpenWeatherMap API", "Axios", "Lucide React"],
      githubLink: "https://github.com/Rahul1721-07",
      liveLink: "https://github.com/Rahul1721-07",
      category: "React App",
      features: [
        "Real-time weather query using OpenWeatherMap API",
        "Dynamic particle animations corresponding to weather main description",
        "Built-in Login and Signup authentication states",
        "Theme switcher supporting Light and Dark modes"
      ],
      challenges: "Rendering dynamic, complex particle animations on screen without compromising frame rate. Resolved by writing hardware-accelerated CSS animations with random keyframe delays."
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      school: "B.K. Birla Institute of Engineering and Technology, Pilani, India",
      period: "Aug 2023 - May 2027 (Expected)",
      grade: "CGPA: 8.4/10",
      accomplishments: [
        "Solved 80+ Data Structures & Algorithms (DSA) problems on LeetCode and GFG using C++.",
        "Certified Full Stack Developer, completed an intensive bootcamp by GeeksforGeeks covering MERN stack.",
        "Awarded Certifications in C, C++, and Python programming by Spoken Tutorial, IIT Bombay."
      ]
    },
    {
      degree: "Senior Secondary (12th), CBSE",
      school: "Thukral Public Sr. Sec. School",
      period: "2023",
      grade: "Percentage: 85.6%",
      accomplishments: [
        "Focused on Science, Physics, Chemistry, and Mathematics."
      ]
    }
  ]
};
