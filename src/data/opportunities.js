// src/data/opportunities.js
// Easy to update: Just add or modify opportunity objects in this array

const opportunities = [
  {
    id: 1,
    startup: "11 Bibby Research",
    title: "Investment & Internships",
    description: "Looking for investments, hiring interns.",
    type: "Investment",
    postedDate: "January 2026",
    tags: ["Technology", "Investment", "Internship"]
  },
  {
    id: 2,
    startup: "Destress",
    title: "Mobile App Developer; Summer Intern (React Native + TypeScript)",
    description: "At Tigerian Corporation, we are creating the future of work-life harmony by addressing the unique pain points of the demographic that embodies the future: students. By using Destress, a lifestyle app, ambitious but overwhelmed students can have it all; a thriving career and optimal mental wellbeing!",
    type: "Internship",
    location: "Remote",
    timeCommitment: "10-20 hrs/week",
    compensation: "Unpaid (with strong potential for future paid role)",
    postedDate: "January 2026",
    tags: ["Technology", "Mobile Development", "React Native", "TypeScript"],
    requirements: [
      "Strong experience with React Native and TypeScript",
      "Bonus: Familiarity with AWS Amplify or similar backend-as-a-service platforms",
      "Solid work ethic, consistent communication, and self-management",
      "Curiosity, initiative, and a startup-ready mindset"
    ],
    responsibilities: [
      "Contribute to the development of our mobile app from the ground up",
      "Collaborate directly with the founders",
      "Ship high-quality features and troubleshoot bugs",
      "Participate in regular check-ins and provide progress updates"
    ],
    whyJoin: [
      "Real ownership and learning experience in an early-stage startup",
      "Flexible, remote-friendly environment",
      "Opportunity to become the first full-time employee based on performance"
    ],
    moreInfo: "https://destressapp.com/about"
  },
  {
    id: 3,
    startup: "Daemo AI",
    title: "Summer Internships",
    description: "Looking for talented, driven interns for the summer 2025! Based in SF, but open to remote as well. Please reach out if you or someone you know is interested -- jimmy@daemo.ai",
    type: "Internship",
    location: "San Francisco / Remote",
    postedDate: "January 2026",
    tags: ["Technology", "AI", "Internship"]
  },
  {
    id: 4,
    startup: "StudyBase",
    title: "Technical Co-Founder",
    description: "Looking for a technical co-founder to help me build out the prototype to take to investors.",
    type: "Co-Founder",
    postedDate: "January 2026",
    tags: ["Technology", "Co-Founder", "Building"]
  }
];

export default opportunities;
