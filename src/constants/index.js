import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  testimonial1,
  testimonial2,
  testimonial3,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "FrontEnd Developer",
    icon: web,
  },
  {
    title: "React JS Developer",
    icon: mobile,
  },
  {
    title: "Quality Assaurance Tester",
    icon: backend,
  },
  
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  
];

const experiences = [
  {
    title: "Frontend Developer",
    company_name: "Imark Digital",
    icon: starbucks,
    iconBg: "#383E56",
    date: "May 2024 - May 2025",
    points: [
      "Developed secure, responsive UIs for fintech dashboards and client portals using React.js along with Tailwind CSS.",
      "Integrated financial APIs, managed state with Redux/Context, and ensured data accuracy with thorough validation.",
      "Implemented performance optimizations, lazy loading, and error boundaries for real-time financial data handling.",
      "Collaborated with backend, QA, and design teams in Agile sprints, wrote unit tests (Jest), and followed Git workflows.",
      "Collaborated using Git and GitHub simulating real-world agile workflows.",
      "Continuously learning backend technologies like Node.js, Express, and MongoDB to become a full stack developer.",
,
    ],
  },
  
  {
    title: "Frontend Developer Internship", 
    company_name: "Verve Innovation Pxt. Ltd.",
    icon: shopify,
    iconBg: "#383E56",
    date: "Feb 2023 - Jul 2023",
    points: [
     "Built responsive web pages using HTML5, CSS3, and JavaScript based on Figma designs.",
     "Developed reusable components in React.js and ensured cross-browser compatibility.",
     "Integrated REST APIs and managed UI state for dynamic content rendering.",
     "Identified and fixed UI bugs to enhance user experience and performance.",
     "Collaborated with developers and designers in Agile sprints using Git and GitHub.",
    ],
  },
  {
    title: "Quality Assaurance Tester",
    company_name: "Imark Digital",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jun 2022 - Jan 2023",
    points: [
      "Executed end-to-end testing of POS transactions including sales, refunds, discounts, and payment methods (cash, card, wallet).",
      "Validated data sync between POS terminals and backend systems for inventory and reporting accuracy.",
      "Performed compatibility testing across various hardware devices like barcode scanners, printers, and card readers.",
      "Logged defects, tracked bugs using Jira, and collaborated with developers for resolution in Agile sprints.",
      ,
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Sujita is a dependable and skilled frontend developer with a sharp eye for UI detail and strong problem-solving abilities. A true team player who delivers quality work on time.",
    name: "Suyash Chand",
    designation: "COO",
    company: "Imark Digital",
    image: testimonial1,
  },
  {
    testimonial:
      "Sujita consistently impressed me with her dedication, quick learning, and clean frontend work. They bring strong React skills, attention to detail, and a great attitude to the team.",
    name: "Lal Bahadur Chhetri",
    designation: "Full Stack Developer",
    company: "Imark Digital",
    image: testimonial2,
  },
  {
    testimonial:
      " Sujita is a hardworking and reliable frontend developer with strong skills in React and UI development. She consistently deliver clean, responsive code and collaborate well in Agile teams. A fast learner and great team player — a valuable asset to any project.!",
    name: "Sabin Ranabhat",
    designation: "Senior Software Engineer",
    company:"Code Himalaya" ,
    image: testimonial3,
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };