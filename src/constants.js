export const ABOUT_ME = {
  name: "ANUJ MAURYA",
  role: "Full Stack Developer",
  // Short bio for the hero section
  bio: "I craft clean, reliable, and intelligent digital experiences. Blending Java enterprise strength with the flexibility of the JAVA stack, I build systems that are fast, secure, and ready to scale.",
  
  // LONG BIO: Use this for a "Read More" modal or a dedicated About page section
  longBio: `
    I am a Full Stack Developer with a deep focus on performance, security, and scalability. Currently pursuing my Computer Science degree, I specialize in building robust applications using both the JAVA stack (MongoDB, Springboot, React, Node.js,Express.js) and the Java ecosystem (Rest Api, MySQL).

    My journey involves solving complex problems—from optimizing database queries in my 'Stayzio' rental platform using Redis caching to implementing rigorous security protocols like Helmet and CSRF protection. I don't just write code; I architect solutions that are fast, secure, and user-centric.

    When I'm not developing web applications, I am refining my problem-solving skills through Data Structures & Algorithms or exploring the latest trends in cloud architecture and system design.
  `,
  
  socials: {
    github:"https://github.com/Anujmaurya6",
    linkedin:"https://www.linkedin.com/in/anuj-maurya-91611823a",
    twitter: "https://twitter.com/@Anuj85914",
    email: "maurya913639@gmail.com"
  }
};

export const PROJECTS = {
  major: [
    {
      title: "Genesis AI – Smart Invoice Generator",
      isFeatured: true,
      problem: "AI-powered invoice management system that generates professional invoices from natural language using Google Gemini AI, with real-time analytics and modern UI.",
      approach: "Built with React/Express/MongoDB, featuring Google Gemini AI for parsing and Razorpay for payments.",
      result: "Instant professional invoice generation with real-time analytics and PDF exports.",
      featureHighlights: [
        "AI-driven invoice generation from text prompts",
        "Dashboard analytics (paid/unpaid tracking)",
        "Dynamic invoice themes",
        "PDF export functionality",
        "Razorpay payment integration"
      ],
      tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB Atlas", "Google Gemini AI", "Razorpay"],
      link: "https://full-stack-invoice-generator-mern-s.vercel.app/",
      github: "https://github.com/Anujmaurya6/full-stack-invoice-generator-mern-stack",
      images: [
        "/project-images/genesis/1.png",
        "/project-images/genesis/2.png",
        "/project-images/genesis/3.png",
        "/project-images/genesis/4.png",
        "/project-images/genesis/5.png"
      ]
    }
  ],
  minor: [
    {
      title: "RealTime Weather App — Full Stack",
      description: "Full-stack weather platform featuring real-time updates via OpenWeather API, secure JWT authentication, and a dedicated scalable Admin Control panel for user management.",
      tags: ["React.js", "Spring Boot", "JPA", "JWT", "MySQL", "OpenWeather API"],
      link: "#",
      github: "https://github.com/Anujmaurya6/Initial-commit-RealTime-Weather-full-stack-",
      images: [
        "/projects/weather/1.png",
        "/projects/weather/2.png",
        "/projects/weather/3.png"
      ]
    },
    {
      title: "SmartQuiz — Java Full Stack Quiz Platform",
      description: "Full stack quiz platform that evaluates users across multiple subjects with real-time scoring and performance tracking.\nIncludes JWT authentication, dynamic question fetching, and quiz attempt history.",
      tags: ["React.js", "Java", "Spring Boot", "Spring Security (JWT)", "JPA", "Hibernate", "MySQL", "Axios", "JUnit", "Mockito"],
      link: "#",
      github: "https://github.com/Anujmaurya6/SmartQuiz-Java-Full-Stack-Quiz-Platform",
      featureHighlights: [
        "Subject-wise quizzes (HTML, Java, JavaScript, Spring Boot)",
        "Difficulty levels: Easy / Medium / Hard",
        "Real-time score calculation",
        "Quiz attempt history tracking (date & time)",
        "Dynamic question fetching from database",
        "JWT authentication system"
      ],
      images: [
        "/projects/smartquiz/1.png",
        "/projects/smartquiz/2.png"
      ]
    },
    {
      title: "InstaPro — Full Stack Social Media App",
      description: "Full stack social media application with JWT authentication and role-based access control.\nIncludes admin-controlled post approval system where content is visible only after admin verification.",
      tags: ["React.js (Vite)", "Tailwind CSS", "React Router DOM", "Java 17", "Spring Boot", "Spring Security (JWT)", "Hibernate/JPA", "MySQL"],
      link: "#",
      github: "https://github.com/Anujmaurya6/InstaPro---Full-Stack-Social-Media-App",
      featureHighlights: [
        "JWT authentication (Login / Signup)",
        "Role-based access (Admin & User)",
        "Users can create posts",
        "Posts require admin approval before publishing",
        "Admin can approve or reject posts",
        "Only approved posts are visible to users",
        "Protected routes with separate dashboards"
      ],
      images: [
        "/projects/instapro/1.png",
        "/projects/instapro/2.png"
      ]
    }
  ],
  hackathons: [
    {
      title: "Nebulon – Smart Financial Vault",
      badge: "Hackathon + Web + Mobile App",
      problem: "Built a secure fintech dashboard MVP under hackathon constraints, focusing on user experience, financial insights, and rapid execution.",
      approach: "Developed with Flutter and Dart, integrated with Insforge backend and real-time APIs.",
      result: "A functional product-ready MVP with Web, App, and APK deployment.",
      tags: ["MERN Stack", "React", "Insforge", "API Integration", "UI/UX Design"],
      link: "https://mttjvyj6.insforge.site/",
      github: "https://github.com/Anujmaurya6/Nebulon-Fintech",
      download: "https://github.com/Anujmaurya6/Nebulon-Fintech/releases/download/v1.0/app-release.apk",
      images: [
        "/projects/nebulon/1.png",
        "/projects/nebulon/2.png",
        "/projects/nebulon/3.png",
        "/projects/nebulon/4.png",
        "/projects/nebulon/5.png"
      ]
    }
  ]
};

// Categorized skills for a "Big" skills section
export const SKILLS_CATEGORIES = {
  languages: ["JavaScript (ES6+)", "Java", "HTML5", "CSS3", "SQL"],
  frontend: ["React.js", "Tailwind CSS", "Framer Motion", "Vite"],
  backend: ["Node.js", "Express.js", "Java Servlets", "JSP", "REST APIs"],
  database: ["MongoDB", "MySQL", "Redis"],
  tools: ["Git & GitHub", "Postman", "VS Code", "IntelliJ IDEA"]
};

// Keep the simple list for the "pills" view
export const SKILLS = [
  "React", "Node.js", "Java", "MongoDB", "MySQL", "Redis", "Express", "Tailwind CSS", "Git"
];