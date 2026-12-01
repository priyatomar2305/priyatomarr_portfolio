export const projects = [
  {
    slug: "chatly",
    title: "Chatly",
    subtitle: "Real-Time Chat Application",
    description:
      "A one-to-one chat application with real-time messaging using Socket.IO.",
    overview:
      "Chatly brings one-to-one conversations into a focused web application. The project combines a React interface with a Node.js and Express backend, Socket.IO messaging and MongoDB chat history.",
    problem:
      "The project focuses on making direct conversations available in a responsive web interface with messages that appear in real time.",
    features: [
      "One-to-one real-time messaging using Socket.IO",
      "JWT authentication with HTTP-only cookies",
      "Chat history stored in MongoDB",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    contribution:
      "Built the one-to-one chat experience, authentication flow and persistent chat history as described in the project resume.",
    image: "/images/chatly-cover.svg",
    github: "https://github.com/priyatomar2305/chatly",
    demo: "https://chatly-navy-chi.vercel.app/",
  },
  {
    slug: "expenseflow",
    title: "ExpenseFlow",
    subtitle: "Expense Management Application",
    description:
      "An income and expense tracker with transaction management, dashboard analytics and AI-powered spending insights.",
    overview:
      "ExpenseFlow is an expense management application for recording transactions and reviewing financial activity. It includes search, filters, sorting, pagination, dashboard analytics and Gemini API-powered insights.",
    problem:
      "The application organizes income and expense records and makes it easier to review transactions and spending patterns.",
    features: [
      "Income and expense transaction management",
      "Search, filters, sorting and pagination",
      "Dashboard analytics",
      "AI-powered spending insights and finance Q&A using Gemini API",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API"],
    contribution:
      "Developed the income and expense tracker, transaction tools, analytics dashboard and AI-powered insight integration described in the resume.",
    image: "/images/expenseflow-cover.svg",
    github: "https://github.com/priyatomar2305/expense-flow",
    demo: "https://expense-flow-ten-vert.vercel.app/",
  },
  {
    slug: "daily-report-management",
    title: "Daily Report Management System",
    subtitle: "Employee Report Management",
    description:
      "An employee daily report system with signup/login, personal report management and an admin dashboard.",
    overview:
      "The Daily Report Management System supports employee daily report submission and personal report management, with an admin dashboard for reviewing reports by employee and date.",
    problem:
      "The project provides a structured way for employees to submit daily reports and for admins to review submitted reports.",
    features: [
      "Employee signup and login",
      "Daily report submission and personal report management",
      "Admin dashboard with employee and date-based reports",
      "Role checks and one-report-per-day validation",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    contribution:
      "Developed employee report submission and management flows, plus admin-side report views and validation described in the resume.",
    image: "/images/daily-report-cover.svg",
    github: "https://github.com/priyatomar2305/Dailyreport_management",
    demo: "https://dailyreport-management.vercel.app/",
  },
];
