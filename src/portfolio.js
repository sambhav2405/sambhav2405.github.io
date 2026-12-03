/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Sambhav Jain",
  title: "Hi all, I'm Sambhav",
  subTitle: emoji("Full-Stack, Android and ML Developer 🚀 building practical products for students, personal safety, exam preparation and everyday business."),
  resumeLink: "",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/sambhav2405",
  linkedin: "https://www.linkedin.com/in/sambhav-jain-596892396/",
  gmail: "jainsambhav877@gmail.com",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "FULL-STACK, ANDROID AND APPLIED MACHINE LEARNING",
  skills: [
    emoji("⚡ Build web apps and interfaces with React, Next.js and Node.js"),
    emoji("⚡ Build Android apps with Kotlin and Java, including on-device AI"),
    emoji("⚡ Ship on Cloudflare, Firebase and Supabase")
  ],
  softwareSkills: [
    {skillName: "html-5", fontAwesomeClassname: "fab fa-html5"},
    {skillName: "css3", fontAwesomeClassname: "fab fa-css3-alt"},
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "reactjs", fontAwesomeClassname: "fab fa-react"},
    {skillName: "nodejs", fontAwesomeClassname: "fab fa-node"},
    {skillName: "android", fontAwesomeClassname: "fab fa-android"},
    {skillName: "java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "php", fontAwesomeClassname: "fab fa-php"},
    {skillName: "database", fontAwesomeClassname: "fas fa-database"},
    {skillName: "firebase", fontAwesomeClassname: "fas fa-fire"},
    {skillName: "python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "cloudflare", fontAwesomeClassname: "fas fa-cloud"}
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: false,
  schools: []
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {role: "Developer", company: "TheMCQ App", companylogo: require("./assets/images/sj_mcq.png"), date: "Present",
     desc: "Exam preparation platform for UPSC and RAS aspirants.",
     descBullets: ["MCQ practice and Prelims mock tests", "AI Mains answer-copy checking, topper answers and mentoring"]},
    {role: "Developer", company: "Lalita Polymer and Packaging", companylogo: require("./assets/images/sj_lalita.png"), date: "Sep 2026 – Present",
     desc: "Website and product catalogue for a maker of plastic housewares.",
     descBullets: ["Online product catalogue for retailers", "Live at lalitapolymer.com"]},
    {role: "Founder & Full-Stack Developer", company: "CampusBee", companylogo: require("./assets/images/sj_campusbee.png"), date: "Jan 2026 – Present",
     desc: "A student networking platform with live chat, team formation and event tracking.",
     descBullets: ["Designed onboarding, profile and collaboration flows", "Hosted and optimised on Cloudflare"]},
    {role: "Product Developer", company: "OmniKavach", companylogo: require("./assets/images/sj_omni.png"), date: "Sep 2025 – Present",
     desc: "A multi-layered personal safety app.",
     descBullets: ["Hardware-triggered SOS workflows", "Scam call detection and hidden camera tracking"]},
    {role: "Freelance Developer & Growth Partner", company: "Retail and LIC business clients", companylogo: require("./assets/images/sj_free.png"), date: "2024 – Present",
     desc: "Custom tools and marketing for local businesses.",
     descBullets: ["Inventory systems, dashboards and lead tracking", "Ad campaign funnels and automation"]}
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false",
  display: false
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "THINGS I HAVE BUILT",
  projects: [
    {projectName: "Face Orbit", projectDesc: "Sorts photos by person on the device, finds yours from a selfie, and shares event photos so each guest gets their own. Android, desktop and web.", footerLink: [{name: "Visit Website", url: "https://faceorbit.jainsambhav877.workers.dev"}, {name: "Code", url: "https://github.com/sambhav2405/face-orbit"}]},
    {projectName: "TheMCQ App", projectDesc: "UPSC and RAS MCQ practice, mock tests, AI Mains copy check, topper answers and mentoring.", footerLink: [{name: "Visit Website", url: "https://themcqapp.com"}]},
    {projectName: "CampusBee", projectDesc: "Networking for college communities: live chat, team formation and event tracking.", footerLink: [{name: "Visit Website", url: "https://campusbee.me"}]},
    {projectName: "Rakshak360 / OmniKavach", projectDesc: "Android safety agent: hardware SOS, scam-call detection and hidden camera checks.", footerLink: []},
    {projectName: "Fresh Mart", projectDesc: "Order groceries and food from home.", footerLink: [{name: "Visit Website", url: "https://canteen-v1.onrender.com/"}, {name: "Code", url: "https://github.com/sambhav2405/CANTEEN-V1"}]},
    {projectName: "The Sambhav Site", projectDesc: "An earlier site of mine, still online.", footerLink: [{name: "Visit Website", url: "https://store-sambhav1.vercel.app"}]},
    {projectName: "Lalita Polymer and Packaging", projectDesc: "Business website and product catalogue of durable plastic housewares for retailers.", footerLink: [{name: "Visit Website", url: "https://lalitapolymer.com"}]},
    {projectName: "Academic Pro (Attendance)", projectDesc: "Attendance and academic companion for college students.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/Attendance-/"}, {name: "Code", url: "https://github.com/sambhav2405/Attendance-"}]},
    {projectName: "SKIT Notes Hub", projectDesc: "Engineering notes and resources for SKIT students.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/skit-notes/"}, {name: "Code", url: "https://github.com/sambhav2405/skit-notes"}]},
    {projectName: "LIC Advisor Website", projectDesc: "Website explaining LIC plans and agent benefits.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/LIC/"}, {name: "Code", url: "https://github.com/sambhav2405/LIC"}]},
    {projectName: "Smart Health Assistant", projectDesc: "A health assistant web app.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/medical/"}, {name: "Code", url: "https://github.com/sambhav2405/medical"}]},
    {projectName: "City Bus Tracker", projectDesc: "City bus tracking web app for Punjab.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/bus/"}, {name: "Code", url: "https://github.com/sambhav2405/bus"}]},
    {projectName: "UPSC AI Answer Checker", projectDesc: "Question-wise AI analysis of written answers.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/cheaker/"}, {name: "Code", url: "https://github.com/sambhav2405/cheaker"}]},
    {projectName: "Riwaayat", projectDesc: "Website of a local ethnic clothing store.", footerLink: [{name: "Visit Website", url: "https://sambhav2405.github.io/Rashi-/"}, {name: "Code", url: "https://github.com/sambhav2405/Rashi-"}]},
    {projectName: "CampusConnect", projectDesc: "Platform listing opportunities for students.", footerLink: []},
    {projectName: "College Canteen", projectDesc: "Canteen ordering web app.", footerLink: [{name: "Code", url: "https://github.com/sambhav2405/canteen"}]},
    {projectName: "AI Call Shield", projectDesc: "AI help against suspicious phone calls.", footerLink: []}
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements 🏆 "),
  subtitle: "Hackathons and stage work",
  achievementsCards: [
    {title: "1st rank, HackXtreme", subtitle: "National-level hackathon by GeeksforGeeks, Noida (April 2026).", image: require("./assets/images/sj_first.png"), imageAlt: "First rank", footerLink: []},
    {title: "3rd rank, MNIT", subtitle: "Hackathon at Malaviya National Institute of Technology.", image: require("./assets/images/sj_third.png"), imageAlt: "Third rank", footerLink: []},
    {title: "Co-anchor, Umang", subtitle: "Co-anchored the Umang cultural fest at SKIT (February 2026).", image: require("./assets/images/sj_anchor.png"), imageAlt: "Umang fest", footerLink: []}
  ],
  display: true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "",
  talks: [],
  display: false
};

// Podcast Section

const podcastSection = {
  title: "",
  subtitle: "",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "",
  display: false
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "Discuss a project or just want to say hi? My inbox is open.",
  number: "",
  email_address: "jainsambhav877@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
