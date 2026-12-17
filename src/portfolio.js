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
  username: "Mohammad Raza",
  title: "Hi, I'm Mohammad Raza",
  subTitle: emoji(
    "MERN Stack Developer with 2+ years of experience building modern, scalable web applications using MongoDB, Express.js, React.js, and Node.js. I specialize in TypeScript, Next.js, NestJS, Tailwind CSS, Redux, RESTful API design, and database modeling, and use AI-powered development tools to code, debug, optimize, and solve problems efficiently."
  ),
  resumeLink: true,
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/mohammadraza123",
  linkedin: "https://www.linkedin.com/in/mohammad-raza-2210b9243/",
  gmail: "mohammadrazaarain10@gmail.com",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle: "MERN STACK DEVELOPER BUILDING SCALABLE, USER-FRIENDLY FULL-STACK APPLICATIONS",
  skills: [
    emoji("⚡ Build responsive, component-based interfaces with React.js, Next.js, TypeScript, Redux, RTK Query, Tailwind CSS, and Ant Design."),
    emoji("⚡ Develop scalable backend services and RESTful APIs with Node.js, Express.js, and NestJS."),
    emoji("⚡ Design and integrate MongoDB and Firebase data models for reliable full-stack applications."),
    emoji("⚡ Create role-based dashboards and workflows for education, ERP, and location-based systems."),
    emoji("⚡ Build Progressive Web Applications with offline-first functionality and automated reporting."),
  ],

  softwareSkills: [
    {
      skillName: "HTML / CSS",
      imageSrc: require("./assets/images/html-css.png"), // or use a URL
    },
    {
      skillName: "JavaScript",
      imageSrc: require("./assets/images/js.png"), // or use a URL
    },
    {
      skillName: "TypeScript",
      imageSrc: require("./assets/images/ts.png"),
    },
    {
      skillName: "Reactjs",
      imageSrc: require("./assets/images/react.png"),
    },
    {
      skillName: "Nextjs",
      imageSrc: require("./assets/images/next.png"),
    },
    {
      skillName: "Expressjs",
      imageSrc: require("./assets/images/express1.png"),
    },
    {
      skillName: "Nodejs",
      imageSrc: require("./assets/images/node.png"),
    },
    {
      skillName: "MongoDB",
      imageSrc: require("./assets/images/mongodb.png"),
    },
    {
      skillName: "Firebase",
      imageSrc: require("./assets/images/firebase.png"),
    },
    {
      skillName: "Tailwind Css",
      imageSrc: require("./assets/images/tailwind.png"),
    },
    {
      skillName: "Ant Design",
      imageSrc: require("./assets/images/ant-design.png"),
    },
    {
      skillName: "Bootstrap",
      imageSrc: require("./assets/images/bootstrap.jpg"),
    },
    {
      skillName: "Redux",
      imageSrc: require("./assets/images/react.png"),
    },
    {
      skillName: "NestJS",
      imageSrc: require("./assets/images/node.png"),
    },
    {
      skillName: "Git / GitHub",
      imageSrc: require("./assets/images/js.png"),
    },
  ],
  
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Ilma University",
      logo: require("./assets/images/Ilmaunilogo.png"),
      subHeader: "BSSE",
      duration: "(Undergraduate)",

      descBullets: [
        "Building a strong foundation in software engineering, programming, and database design",
        "Studying data structures, algorithms, object-oriented programming, and computer systems",
        "Applying software development principles through real-world academic projects"
      ]
    },
    // {
    //   schoolName: "Intermediate",
    //   logo: require("./assets/images/college.jpg"),
    //   subHeader: "In Computer Science",
    //   duration: "2023",
    //   descBullets: [
    //     "Gained foundational knowledge in programming, algorithms, and data structures.",
    //     "Hands-on experience with problem-solving, software development, and computer systems."
    //   ]
    // },
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "MERN Stack Developer",
      company: "Digital Bee Studio",
      companylogo: require("./assets/images/digital_bee_studio_logo.jpg"),
      date: "03/2025 – Present",
      descBullets: [
        "Developing a scalable School Portal Management System with role-based workflows and interactive dashboards.",
        "Building full-stack features with MongoDB, Express.js, React.js, Node.js, Next.js, TypeScript, and Tailwind CSS.",
        "Contributing RESTful APIs and responsive UI components for reliable academic administration workflows."
      ]
    },
    {
      role: "MERN Stack Developer",
      company: "Rayon Studios",
      companylogo: require("./assets/images/rayon.png"),
      date: "05/2024 – 02/2025",
      descBullets: [
        "Individually designed and developed complete full-stack websites end-to-end.",
        "Built client-facing React interfaces and supporting Node.js backend logic.",
        "Implemented application features, APIs, and mobile-responsive layouts as a Junior MERN Stack Developer."
      ]
    },
    {
      role: "Software Engineering Intern",
      company: "IT Panda",
      companylogo: require("./assets/images/itpanda.jpg"),
      date: "01/2024 – 03/2024",
      descBullets: [
        "Completed a 3-month internship working on JavaScript, React.js, and Node.js projects.",
        "Gained hands-on experience across frontend and backend fundamentals.",
        "Strengthened core web development skills by contributing to real-world MERN stack tasks."
      ]
    },
    
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Projects",
  subtitle: "FULL-STACK PRODUCTS AND PLATFORMS I HAVE BUILT OR CONTRIBUTED TO",
  projects: [
    {
      projectName: "My Quran Journey",
      images: [
        require("./assets/images/project-favicons/my-quran-journey.png")
      ],
      projectDesc: [
        {
          description:
            "A full-stack interactive application that helps children learn the Quran Surah-wise and Juz-wise."
        },
        {
          description: (
            <>
              <strong>Tech Stack:</strong> React, Node.js, Express.js, MongoDB
            </>
          )
        },
        {description: "Includes audio recitations, multilingual translations, unlockable activities, and quiz-based memorization."},
        {description: "Designed a responsive, reusable, and gamified interface for young users."}
      ],
      footerLink: [
        {
          name: "Visit Website",
          url: "https://quran.myquranjourney.app"
        }
      ]
    },
    {
      projectName: "Alif Kids",
      images: [
        require("./assets/images/project-favicons/alif-kids.png")
      ],
      projectDesc: [
        {
          description:
            "A full-stack children's digital library for Islamic stories, audiobooks, and animated learning content."
        },
        {
          description: (
            <>
              <strong>Tech Stack:</strong> React, Node.js, MongoDB
            </>
          )
        },
        {description: "Supports multi-profile management and membership-based content unlocking."},
        {description: "Built responsive layouts and smooth content discovery for an engaging kid-friendly experience."}
      ],
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.alifkids.app"
        }
      ]
    },
    {
      projectName: "Smart School Solutions",
      images: [
        require("./assets/images/project-favicons/smart-school.png")
      ],
      projectDesc: [
        {
          description:
            "A comprehensive school management SaaS/ERP platform covering curriculum, attendance, payroll, finance, admissions, and communications."
        },
        {
          description: (
            <>
              <strong>Tech Stack:</strong> React, REST APIs, Next.js, Tailwind CSS
            </>
          )
        },
        {description: "Built responsive, multilingual UI components for web and mobile users."},
        {description: "Serves administrators, teachers, students, and parents."}
      ],
      footerLink: [
        {
          name: "Visit Website",
          url: "https://portal.smartschool.solutions"
        }
      ]
    },
    {
      projectName: "Work-Track",
      images: [
        require("./assets/images/project-favicons/work-track.png")
      ],
      projectDesc: [
        {
          description:
            "A location-based check-in/check-out attendance system for employees to record work hours via geolocation."
        },
        {
          description: (
            <>
              <strong>Tech Stack:</strong> React, Node.js, Express.js, MongoDB, PWA
            </>
          )
        },
        {description: "Includes automated monthly email reports and secure authentication."},
        {description: "Designed with offline-first PWA functionality for reliable field use."}
      ],
      footerLink: [
        {
          name: "Visit Website",
          url: "https://work-track-frontend-topaz.vercel.app"
        }
      ]
    }
  ],
  display: true
};


// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !"

  // achievementsCards: [
  //   {
  //     title: "Google Code-In Finalist",
  //     subtitle:
  //       "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
  //     image: require("./assets/images/codeInLoo.webp"),
  //     imageAlt: "Google Code-In Logo",
  //     footerLink: [
  //       {
  //         name: "Certification",
  //         url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
  //       },
  //       {
  //         name: "Award Letter",
  //         url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
  //       },
  //       {
  //         name: "Google Code-in Blog",
  //         url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
  //       }
  //     ]
  //   },
  //   {
  //     title: "Google Assistant Action",
  //     subtitle:
  //       "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
  //     image: require("./assets/images/googleAssistantLogo.webp"),
  //     imageAlt: "Google Assistant Action Logo",
  //     footerLink: [
  //       {
  //         name: "View Google Assistant Action",
  //         url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
  //       }
  //     ]
  //   },

  //   {
  //     title: "PWA Web App Developer",
  //     subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
  //     image: require("./assets/images/pwaLogo.webp"),
  //     imageAlt: "PWA Logo",
  //     footerLink: [
  //       {name: "Certification", url: ""},
  //       {
  //         name: "Final Project",
  //         url: "https://pakistan-olx-1.firebaseapp.com/"
  //       }
  //     ]
  //   }
  // ],
  // display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  // blogs: [
  //   {
  //     url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
  //     title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
  //     description:
  //       "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
  //   },
  //   {
  //     url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
  //     title: "Why REACT is The Best?",
  //     description:
  //       "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
  //   }
  // ],
  // display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  // talks: [
  //   {
  //     title: "Build Actions For Google Assistant",
  //     subtitle: "Codelab at GDG DevFest Karachi 2019",
  //     slides_url: "https://bit.ly/saadpasta-slides",
  //     event_url: "https://www.facebook.com/events/2339906106275053/"
  //   }
  // ],
  // display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Reach out me via",
  number: "+92-3068565775",
  email_address: "mohammadrazaarain10@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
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
