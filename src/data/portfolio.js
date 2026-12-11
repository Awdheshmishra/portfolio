export const profile = {
  name: "Awdhesh Mishra",
  email: "awdheshmishra310@gmail.com",
  phone: "+91-6388573740",
  github: "https://github.com/Awdheshmishra",
  linkedin: "https://www.linkedin.com/in/awdhesh-mishra-09780932a",
  leetcode: "https://leetcode.com/u/awdheshmishra/",
  resume: "/assets/resume/awdhesh-mishra-resume.pdf",
  photo: "/assets/images/awdhesh-mishra.png",
};

export const projects = [
  {
    number: "01",
    title: "ApnaBuddy",
    category: "Full-stack",
    image: "/assets/images/projects/apnabuddy.svg",
    imageAlt: "Illustrated ApnaBuddy campus rental marketplace interface",
    description:
      "A campus-first rental marketplace where students list essentials, request hourly or daily bookings, and manage handover and returns. Includes email OTP authentication, booking dashboards, QR pickup and return, Cloudinary uploads, and optional Razorpay test checkout.",
    tags: ["React", "Node.js", "MongoDB", "Razorpay"],
    live: "https://apnabuddy.vercel.app/",
  },
  {
    number: "02",
    title: "Infinity",
    subtitle: "YouTube-inspired video discovery",
    category: "Video",
    image: "/assets/images/projects/infinity.svg",
    imageAlt: "Illustrated Infinity video discovery home screen",
    description:
      "A responsive video discovery experience with topic filters, search, an embedded player, and local Watch Later and viewing history. Built as an installable React app; live YouTube search is optional and requires a restricted API key.",
    tags: ["React", "Vite", "YouTube embeds", "PWA"],
    live: "https://free-yt.vercel.app/",
    github: "https://github.com/Awdheshmishra/free-YT",
  },
  {
    number: "03",
    title: "NepCart",
    category: "Full-stack",
    image: "/assets/images/projects/nepcart.svg",
    imageAlt: "Illustrated NepCart ecommerce storefront and product cards",
    description:
      "A full-stack MERN e-commerce application with product browsing, cart management, order flow, a responsive interface, REST APIs, and a MongoDB-backed data layer.",
    tags: ["React", "Node.js", "MongoDB"],
    live: "https://npcart.vercel.app/",
  },
  {
    number: "04",
    title: "Climate Intelligence Hub",
    category: "AI / ML",
    image: "/assets/images/projects/climate-hub.svg",
    imageAlt: "Illustrated climate dashboard with forecast and weather data",
    description:
      "An AI-powered climate platform for real-time weather insights and generated environmental forecasts, with event-driven workflows and an accessible React interface.",
    tags: ["React", "Python", "AI"],
    live: "https://climate-frontend-i8x6.onrender.com/",
    github: "https://github.com/Awdheshmishra/climate-change-predictor",
  },
  {
    number: "05",
    title: "Fake News Detector",
    category: "Full-stack",
    image: "/assets/images/projects/fake-news.svg",
    imageAlt: "Illustrated fact-checking dashboard with an analysis result",
    description:
      "A MERN platform for news verification with role-based access control, REST APIs, centralized error handling, and Redux Toolkit state management.",
    tags: ["MERN", "Redux Toolkit", "REST API"],
    github: "https://github.com/Awdheshmishra/fake-news-detector-1",
  },
];

export const skills = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "Python", "Java"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    title: "Engineering",
    items: ["DSA", "OOP", "DBMS", "Operating systems", "Git", "Docker basics", "Postman"],
  },
];
