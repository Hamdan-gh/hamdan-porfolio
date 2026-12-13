/* Change this file to get your personal Portfolio */

// Summary And Greeting Section

const illustration = {
  animated: true // set to false to use static SVG
};

const greeting = {
  username: "Hamdan Sibdoo Zakaria Hamidu",
  title: "Hi, I'm Hamdan (P-DEV)",
  subTitle: "Computer Science Graduate | Full-Stack & Software Developer | Founder of AgroLink & HIGAN TECHNOLOGIES",
  resumeLink: "/resume.pdf", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Hamdan-gh",
  linkedin: "https://www.linkedin.com/in/hamdan-hamidu",
  gmail: "hamdan.hamidu@higantech.com",
  twitter: "https://twitter.com/yourhandle",
  facebook: "https://www.facebook.com/yourprofile",
  instagram: "https://www.instagram.com/yourhandle",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle: "FULL-STACK DEVELOPER & TECH INNOVATOR EXPLORING CUTTING-EDGE TECHNOLOGIES",
  skills: [
    "⚡ Build responsive and interactive web applications with React, HTML5, CSS3, and JavaScript",
    "⚡ Develop robust backend systems with Node.js, Express, REST APIs, and database management",
    "⚡ Create AgriTech solutions connecting farmers with markets and logistics (AgroLink)",
    "⚡ Implement IoT systems for environmental monitoring and smart infrastructure (SaniTrack, SaniSentinel)",
    "⚡ Design blockchain-based verification systems and smart contracts (EcoGrow)",
    "⚡ Integrate payment gateways (Paystack), SMS services (Arkesel), and OAuth authentication",
    "⚡ Deploy and manage applications on cloud platforms (Vercel, Render, Firebase)"
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "NPM",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "GitHub",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "Database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "API",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "Cloud",
      fontAwesomeClassname: "fas fa-cloud"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University for Development Studies",
      logo: require("./assets/images/uds.jpg"),
      subHeader: "Bachelor of Science in Computer Science",
      duration: "September 2022 - November 2026",
      desc: "Graduated with Honours",
      descBullets: [
        "Specialized in Software Engineering, Data Structures & Algorithms, and Database Systems",
        "Completed Final Year Project: Smart Assessment System for Educational Institutions",
        "Active member of Computer Science Students Association",
        "Participated in hackathons and coding competitions"
      ]
    },
    {
      schoolName: "Open Heaven School",
      logo: require("./assets/images/school_logo.png"),
      subHeader: "National Service Personnel",
      duration: "2026 - 2027",
      desc: "Contributing to Educational Excellence",
      descBullets: [
        "Preparing JHS Basic 7 Career Technology examination papers",
        "Developing comprehensive marking guides for 2026/2027 academic year",
        "Mentoring students in ICT and technology-related subjects"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, // Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend Development (React, HTML, CSS, JavaScript)",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend Development (Node.js, Express, REST APIs)",
      progressPercentage: "85%"
    },
    {
      Stack: "Database & Cloud (MongoDB, Firebase, Vercel)",
      progressPercentage: "80%"
    },
    {
      Stack: "IoT & Embedded Systems (ESP32, Arduino)",
      progressPercentage: "75%"
    },
    {
      Stack: "Blockchain & Smart Contracts",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section
};

// Work experience section

const workExperiences = {
  display: true, // Set it to true to show workExperiences Section
  experience: [
    {
      role: "Founder & Lead Developer",
      company: "AgroLink",
      companylogo: require("./assets/images/agrolink_logo.png"),
      date: "2024 - Present",
      desc: "Revolutionizing agricultural trade in Northern Ghana",
      descBullets: [
        "Built full-stack platform connecting smallholder farmers with buyers and logistics drivers",
        "Integrated Paystack payment gateway for secure transactions",
        "Implemented real-time marketplace, logistics tracking, and SMS notifications (Arkesel)",
        "Deployed on agrolinkgh.com serving farmers across Northern Ghana",
        "Tech Stack: React, Node.js, Express, MongoDB, Paystack API, Arkesel SMS"
      ]
    },
    {
      role: "Founder & CEO",
      company: "HIGAN TECHNOLOGIES",
      companylogo: require("./assets/images/higan_logo.png"),
      date: "2023 - Present",
      desc: "Building innovative tech solutions for African markets",
      descBullets: [
        "Leading development of multiple products including payment systems and delivery platforms",
        "Managing cross-functional teams and product development lifecycle",
        "Implementing scalable architectures and best practices",
        "Partnering with businesses for custom software solutions"
      ]
    },
    {
      role: "National Service Personnel",
      company: "Open Heaven School",
      companylogo: require("./assets/images/school_logo.png"),
      date: "2026 - 2027",
      desc: "Educational Content Development",
      descBullets: [
        "Preparing JHS Basic 7 Career Technology examination papers",
        "Creating comprehensive marking guides for 2026/2027 academic year",
        "Ensuring alignment with Ghana Education Service curriculum standards",
        "Mentoring students in ICT and technology subjects"
      ]
    },
    {
      role: "Internship - Customer Care & IT Support",
      company: "Stanbic Bank (via AgroLink Partnership)",
      companylogo: require("./assets/images/Deetek.jpg"),
      date: "2024",
      desc: "Banking Technology & Customer Service",
      descBullets: [
        "Provided customer care services for banking clients",
        "Resolved IT-related issues and technical support requests",
        "Assisted with AgroLink-Stanbic collaboration initiatives",
        "Gained insights into financial technology and banking operations"
      ]
    },
    {
      role: "Software Engineering Intern",
      company: "HackerBoost",
      companylogo: require("./assets/images/Hackerboost.jpg"),
      date: "2023 - 2024",
      desc: "Software Development & Database Management",
      descBullets: [
        "Learned advanced software engineering principles and best practices",
        "Worked on banking software solutions and financial applications",
        "Gained expertise in database management and optimization",
        "Collaborated on real-world projects with experienced developers",
        "Enhanced skills in full-stack development and system architecture"
      ]
    },
    {
      role: "Publicity Secretary",
      company: "Better Dream Foundation Ghana",
      companylogo: require("./assets/images/better dream foundation.jpg"),
      date: "2024 - Present",
      desc: "Driving youth empowerment and IT initiatives",
      descBullets: [
        "Managing public relations and community outreach programs",
        "Coordinating IT training workshops for underprivileged youth",
        "Developing digital marketing strategies for foundation programs",
        "Building partnerships with tech companies and educational institutions"
      ]
    },
    {
      role: "Deputy Clerk, Majority Caucus",
      company: "UDS Student Parliament",
      companylogo: require("./assets/images/student parliament.jpg"),
      date: "2024 - 2025",
      desc: "Student Leadership & Governance",
      descBullets: [
        "Managed parliamentary documentation and legislative processes",
        "Coordinated student welfare initiatives and policy advocacy",
        "Facilitated communication between student body and administration"
      ]
    },
    {
      role: "Cardano Ghana Ambassador",
      company: "Cardano Blockchain",
      companylogo: require("./assets/images/cardano_logo.png"),
      date: "2023 - 2024",
      desc: "Blockchain Advocacy & Community Building",
      descBullets: [
        "Educated students and developers about blockchain technology and Cardano",
        "Organized workshops and hackathons on smart contract development",
        "Built connections between Ghanaian developers and global Cardano community"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Projects & Startups",
  subtitle: "INNOVATIVE SOLUTIONS SOLVING REAL-WORLD PROBLEMS",
  projects: [
    {
      image: require("./assets/images/agrolink_banner.jpg"),
      projectName: "AgroLink",
      projectDesc: "AgriTech platform connecting smallholder farmers in Northern Ghana with buyers and logistics drivers. Features marketplace, real-time tracking, Paystack payments, and SMS notifications.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://agrolinkgh.com"
        }
      ]
    },
    {
      image: require("./assets/images/higan_banner.png"),
      projectName: "HIGAN TECHNOLOGIES",
      projectDesc: "Technology company building innovative software solutions including payment systems, delivery platforms, and custom business applications for African markets.",
      footerLink: [
        {
          name: "Learn More",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/exsie_banner.jpg"),
      projectName: "EXSIE Delivery",
      projectDesc: "On-demand delivery platform streamlining logistics and package delivery services with real-time tracking and efficient route optimization.",
      footerLink: [
        {
          name: "View Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/sanisentinel_banner.png"),
      projectName: "SaniSentinel",
      projectDesc: "IoT-based sanitation monitoring system for public facilities, tracking cleanliness metrics and maintenance schedules with real-time alerts.",
      footerLink: [
        {
          name: "GitHub Repository",
          url: "https://github.com/yourusername/sanisentinel"
        }
      ]
    },
    {
      image: require("./assets/images/sanitracker_banner.png"),
      projectName: "SaniTrack - IoT Flood Monitor",
      projectDesc: "ESP32-based flood monitoring system with ultrasonic sensors, real-time web dashboard, and SMS alerts for disaster prevention in Northern Ghana.",
      footerLink: [
        {
          name: "View Demo",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/ecogrow_banner.png"),
      projectName: "EcoGrow",
      projectDesc: "Blockchain-powered tree planting platform with QR code verification, smart contracts for carbon credits, and transparent environmental impact tracking.",
      footerLink: [
        {
          name: "Explore Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/assessment_banner.png"),
      projectName: "Smart Assessment System",
      projectDesc: "Final Year Project: AI-powered educational assessment platform with automated grading, analytics dashboard, and student performance insights.",
      footerLink: [
        {
          name: "View Documentation",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "Achievements & Certifications",
  subtitle: "MILESTONES, AWARDS, AND COMMUNITY LEADERSHIP",

  achievementsCards: [
    {
      title: "Millennium Fellowship 2024",
      subtitle: "Selected as a Millennium Fellow for youth leadership and social impact initiatives across Ghana.",
      image: require("./assets/images/millennium_cert.png"),
      imageAlt: "Millennium Fellowship Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: "#"
        }
      ]
    },
    {
      title: "Better Dream Foundation Ghana - IT Initiative Lead",
      subtitle: "Leading technology education and empowerment programs for underprivileged youth in Northern Ghana.",
      image: require("./assets/images/bdf_achievement.png"),
      imageAlt: "Better Dream Foundation Achievement",
      footerLink: [
        {
          name: "Learn More",
          url: "#"
        }
      ]
    },
    {
      title: "Computer Science Graduate - UDS",
      subtitle: "Successfully completed B.Sc. Computer Science at University for Development Studies (November 27, 2026) with Honours.",
      image: require("./assets/images/graduation_cert.png"),
      imageAlt: "UDS Graduation Certificate",
      footerLink: []
    },
    {
      title: "Cardano Blockchain Ambassador",
      subtitle: "Advocated for blockchain technology adoption and educated developers across Ghana on Cardano ecosystem.",
      image: require("./assets/images/cardano_badge.png"),
      imageAlt: "Cardano Ambassador Badge",
      footerLink: [
        {
          name: "View Profile",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Technical Writing & Blogs",
  subtitle: "SHARING KNOWLEDGE AND EXPERIENCES IN SOFTWARE DEVELOPMENT",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "#",
      title: "Building AgroLink: Connecting Farmers in Northern Ghana",
      description: "A deep dive into building a full-stack AgriTech platform with React, Node.js, and Paystack integration for rural farmers."
    },
    {
      url: "#",
      title: "IoT Flood Monitoring with ESP32: SaniTrack System",
      description: "How I built a real-time flood monitoring system using ESP32 microcontrollers and web technologies for disaster prevention."
    },
    {
      url: "#",
      title: "Implementing Blockchain Verification for Tree Planting",
      description: "Technical guide to building EcoGrow - a blockchain-based platform for transparent environmental impact tracking."
    },
    {
      url: "#",
      title: "From Student to Founder: My Journey with HIGAN TECHNOLOGIES",
      description: "Lessons learned building a tech startup in Ghana while completing my Computer Science degree."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS & COMMUNITY ENGAGEMENT",
  subtitle: "SPEAKING AT EVENTS AND WORKSHOPS",

  talks: [
    {
      title: "Youth Empowerment Through Technology",
      subtitle: "Better Dream Foundation Ghana Workshop",
      slides_url: "#",
      event_url: "#"
    },
    {
      title: "Introduction to Blockchain Development",
      subtitle: "Cardano Ghana Developer Meetup",
      slides_url: "#",
      event_url: "#"
    },
    {
      title: "Building AgriTech Solutions for Rural Communities",
      subtitle: "UDS Computer Science Department Seminar",
      slides_url: "#",
      event_url: "#"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: "Podcast & Interviews",
  subtitle: "SHARING INSIGHTS AND EXPERIENCES",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: "Contact Me",
  subtitle: "LET'S BUILD SOMETHING AMAZING TOGETHER",
  number: "+233-XX-XXX-XXXX",
  email_address: "hamdan.hamidu@higantech.com"
};

// Twitter Section

const twitterDetails = {
  userName: "yourhandle", // Replace "yourhandle" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for opportunities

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
  isHireable
};

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: require("./assets/lottie/developer.json"),
  duration: 2000 // Set animation duration in milliseconds
};
