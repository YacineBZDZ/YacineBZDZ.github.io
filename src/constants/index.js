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
  n8n,
  Python,
  CSharp,
  Flutter,
  FastApi,
  ScikitLearn,
  TensorFlow,
  TabibMeetPrensentation,
  Keras,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  apollo,
  threejs,
  tabibmeet,
  ITrust,
  Teletic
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
    title: "MLOPs Engineer",
    icon: creator,
  },
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Mobile Developer",
    icon: mobile,
  },
  {
    title: "Full-Stack Developer",
    icon: backend,
  },
 
];

const technologies = [
 {
    name: "Python",
    icon: Python,
  },
   {
    name: "CSharp",
    icon: CSharp,
  },
  {
    name: "Flutter",
    icon: Flutter,
  },
    {
    name: "FastApi",
    icon: FastApi,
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
    name: "ScikitLearn",
    icon: ScikitLearn,
  },
   {
    name: "TensorFlow",
    icon: TensorFlow,
  },

  {
    name: "n8n",
    icon: n8n,
  },
  /*
    {
    name: "HTML 5",
    icon: html,
  },
    {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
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
    name: "figma",
    icon: figma,
  },*/

  {
    name: "git",
    icon: git,
  },

  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "MLOPS Intern",
    company_name: "Apollo Green Solutions",
    icon: apollo,
    iconBg: "#151CBF",
    date: "Septebmer 2025 - January 2026 (6 months)",
    points: [
      "Developing and maintaining pipelines to improve the models integration in the platform.",
      "Improving the platform by Implementing responsive design and ensuring cross-browser compatibility.",
    ],
  },
  {
    title: "Mobile Developer Intern",
    company_name: "Medical Office",
    icon: tabibmeet,
    iconBg: "#169420",
    date: "January 2025 - April 2025 (4 months)",
    points: [
      "Development of a cross-platform mobile application for online medical appointment management.",
      "Project Planning: Analysis of technologies (programming languages, frameworks, databases) and hosting options, selection of the most suitable solutions, design of UML diagrams to model the application architecture.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Features: CRUD operations, secure authentication system, management of distinct user sessions, advanced encryption using JSON Web Token (JWT), appointment scheduling logic, integration of WebSockets for real-time updates, availability management, two-factor authentication (2FA), Integrating Push Notifications, compliance with HIPAA and GDPR regulations.",
      "Related Technologies: Flutter, FastAPI , PostgreSQL.",


    ],
  },
  {
    title: "Soc Analyst",
    company_name: "ITrust",
    icon: ITrust,
    iconBg: "#FFFFFF",
    date: "January 2024 - April 2024 (4 months)",
    points: [
      "Supervised the network infrastructure of multiple client organizations.",
      "Identified, analyzed, and assessed security events.",
      "Reported security incidents and provided immediate recommendations for mitigation.",
      " Assisted in incident response and resolution processes Contributed to the implementation of detection services (SIEM, EDR, etc.).",
      "Participated in the development and maintenance of event correlation rules.",
      "Contributed to continuous threat intelligence and monitoring efforts.",

    
    ],
  },
  {
    title: "Full stack Developer",
    company_name: "Teletic",
    icon: Teletic,
    iconBg: "#FFFFFF",
    date: "April 2023 - June 2023 (3 months)",
    points: [
      "Developing and maintaining web applications for managing electronic payment terminals.",
      "Project planning : design using UML diagrams.",
      "Implementation of core functionalities: CRUD operations, Authentication system with advanced encryption (JSON Web Token), Separate sessions for different user roles, File upload and transfer, Integration of location tracking on a map.",
      "Related Technologies:Spring Boot, Spring Security, Angular.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "TabibMeet",
    description:
      "Web-based platform that allows users to search, book, and manage Appointments.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "FasApi",
        color: "green-text-gradient",
      },
      {
        name: "Postgresql",
        color: "pink-text-gradient",
      },
    ],
    image: TabibMeetPrensentation,
    source_code_link: "https://www.tabibmeet.com/",
  },
  /*{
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
  },*/
];

export { services, technologies, experiences, testimonials, projects };