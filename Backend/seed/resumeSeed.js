import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Resume from "../models/Resume.js";

dotenv.config();

export const seedResumePayload = {
  slug: "gaurav-kumar",
  profile: {
    name: "Gaurav Kumar",
    degree: "B.Tech in Computer Science and Engineering (2024–2028)",
    institution: "Shri Phanishwar Nath Renu Engineering College (SPNREC), Araria, Bihar",
    phone: "+91 7631817989",
    email: "Gauravkumar20843@gmail.com",
    summary:
      "Full-Stack MERN Developer with strong foundations in Web Development, Software Engineering, Data Structures & Algorithms (DSA), OOP, System Design basics, Problem Solving, and REST APIs. Experienced in building and deploying scalable web applications and developer tools using React.js, Vite, Node.js, Express.js, MongoDB Atlas, Git & GitHub, and Render."
  },
  educationHistory: [
    {
      id: "btech",
      level: "B.Tech (CSE)",
      program: "B.Tech in Computer Science and Engineering (2024–2028)",
      institution: "Shri Phanishwar Nath Renu Engineering College (SPNREC), Araria, Bihar",
      score: ""
    },
    {
      id: "class-12",
      level: "Class XII (11th & 12th)",
      program: "Higher Secondary (11th & 12th)",
      institution: "+SS High School, Sono, Jamui",
      score: "75%"
    },
    {
      id: "class-10",
      level: "Class X (10th)",
      program: "Matriculation (10th)",
      institution: "UHS Lakraha, Sono, Jamui",
      score: "84%"
    }
  ],
  links: {
    github: "https://github.com/codewithgaurav-stack",
    linkedin: "https://www.linkedin.com",
    x: "https://x.com",
    leetcode: "https://leetcode.com/u/quickGaurav/",
    neetcode: "https://neetcode.io/"
  },
  skills: [
    "Full-Stack",
    "MERN Stack",
    "Full-Stack Developer",
    "Web Development",
    "Software Engineering",
    "React.js",
    "Vite",
    "JavaScript (ES6+)",
    "HTML5",
    "CSS3",
    "Responsive UI",
    "State Management",
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT / Auth",
    "OTP Authentication",
    "WebSockets",
    "CRUD",
    "MongoDB",
    "MongoDB Atlas",
    "Mongoose",
    "MySQL",
    "Render",
    "Cloudinary",
    "Nodemailer",
    "Data Structures & Algorithms (DSA)",
    "OOP",
    "System Design basics",
    "Problem Solving",
    "Java",
    "Python",
    "C",
    "Git & GitHub",
    "AST Parsing",
    "GraphRAG"
  ],
  projects: [
    {
      name: "ExpenseTracker",
      stack: [
        "Full-Stack",
        "MERN",
        "MongoDB Atlas",
        "Express.js",
        "React.js",
        "Vite",
        "Node.js",
        "REST APIs",
        "JWT / Auth",
        "OTP",
        "CRUD",
        "Render"
      ],
      description:
        "Built a Full-Stack MERN personal finance application with REST APIs, JWT / Auth, OTP authentication, CRUD expense management, password reset, and dark/light theme support, deployed on Render.",
      githubUrl: "https://github.com/codewithgaurav-stack/Expence-Tracker",
      liveUrl: "https://expence-tracker-1-s3mh.onrender.com/"
    },
    {
      name: "Track My Class",
      stack: [
        "Full-Stack",
        "MERN",
        "MongoDB Atlas",
        "Express.js",
        "React.js",
        "Vite",
        "Node.js",
        "REST APIs",
        "CRUD",
        "Render"
      ],
      description:
        "Developed a Full-Stack MERN student attendance tracking system with REST APIs and CRUD workflows to track classes, monitor attendance, and manage records on Render.",
      githubUrl: "https://github.com/codewithgaurav-stack/TrackMyClass",
      liveUrl: "https://trackmyclass-frontend-9v4q.onrender.com/"
    },
    {
      name: "Unboxwish",
      stack: [
        "Full-Stack",
        "MERN",
        "MongoDB Atlas",
        "Cloudinary",
        "Nodemailer",
        "REST APIs",
        "Render"
      ],
      description:
        "Engineered a Full-Stack scheduled surprise wish delivery platform using REST APIs, Cloudinary media storage, and Nodemailer notifications, deployed on Render.",
      githubUrl: "https://github.com/codewithgaurav-stack/unboxwish",
      liveUrl: "https://unboxwish-frontend.onrender.com/"
    },
    {
      name: "CodeAtlas",
      stack: ["React.js", "Vite", "Node.js", "AST", "GraphRAG", "System Design basics"],
      description:
        "Built a repository analysis application using AST parsing and GraphRAG workflows with modular architecture and System Design basics to explore codebases.",
      githubUrl: "https://github.com/codewithgaurav-stack/CodeAtlas",
      liveUrl: "https://codeatlas-frontend-kck6.onrender.com/"
    },
    {
      name: "ChronoBox",
      stack: ["React.js", "Vite", "Node.js", "WebSockets", "AST", "OOP"],
      description:
        "Created an interactive execution environment featuring a time-travel state tree, AST security checks, OOP structure, and real-time WebSocket terminal streaming.",
      githubUrl: "https://github.com/codewithgaurav-stack/chronobox",
      liveUrl: "https://chronobox-frontend.onrender.com/"
    }
  ],
  certifications: [
    {
      title: "Python for Machine Learning",
      issuer: "IIT Bombay / Spoken Tutorial",
      url: "https://www.linkedin.com"
    },
    {
      title: "JavaScript Certification",
      issuer: "IIT Bombay / Spoken Tutorial",
      url: "https://www.linkedin.com"
    },
    {
      title: "PHP & MySQL Certification",
      issuer: "IIT Bombay / Spoken Tutorial",
      url: "https://www.linkedin.com"
    },
    {
      title: "Full Stack & Placement DSA",
      issuer: "Apna College",
      url: "https://www.linkedin.com"
    },
    {
      title: "Programming in Java",
      issuer: "NPTEL",
      url: "https://www.linkedin.com"
    }
  ],
  languages: ["Hindi", "English"],
  hobbies: ["Movies", "Drama", "Listening to Music"]
};

const runSeed = async () => {
  try {
    await connectDB();
    await Resume.findOneAndUpdate(
      { slug: seedResumePayload.slug },
      { $set: seedResumePayload },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
    );
    console.log("Resume seed data synced successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

// Direct execution check when run as `node seed/resumeSeed.js`
if (process.argv[1] && process.argv[1].endsWith("resumeSeed.js")) {
  runSeed();
}