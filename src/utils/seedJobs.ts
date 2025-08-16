import { addJob } from "../services/jobService";

// Seed data for initial jobs
export const seedJobsData = async () => {
   const jobsData = [
      {
         title: "Senior Frontend Developer",
         company: "TechCorp",
         location: "Remote",
         type: "Full-time",
         salary: "$90,000 - $130,000",
         tags: ["React", "TypeScript", "CSS"],
         postedDate: "2 days ago",
         logo: "https://readdy.ai/api/search-image?query=modern%20tech%20company%20logo%20with%20blue%20gradient%20colors%2C%20professional%20software%20development%20branding%2C%20corporate%20technology%20emblem%20with%20clean%20background&width=80&height=80&seq=techcorp-logo&orientation=squarish",
         featured: true,
         website: "https://techcorp.example.com",
         description:
            "We are looking for a Senior Frontend Developer to join our innovative team and help build cutting-edge web applications.",
         requirements: [
            "5+ years React experience",
            "Strong TypeScript skills",
            "Experience with modern CSS frameworks",
         ],
         benefits: [
            "Remote work",
            "Health insurance",
            "401k matching",
            "Flexible hours",
         ],
         category: "Development",
      },
      {
         title: "UX/UI Designer",
         company: "DesignHub",
         location: "Remote",
         type: "Full-time",
         salary: "$70,000 - $100,000",
         tags: ["Figma", "Adobe XD", "User Research"],
         postedDate: "1 day ago",
         logo: "https://readdy.ai/api/search-image?query=creative%20design%20agency%20logo%20with%20colorful%20gradient%2C%20modern%20design%20studio%20branding%2C%20artistic%20company%20emblem%20with%20minimalist%20background&width=80&height=80&seq=designhub-logo&orientation=squarish",
         featured: false,
         website: "https://designhub.example.com",
         description:
            "Join our creative team as a UX/UI Designer and help create beautiful, user-centered digital experiences.",
         requirements: [
            "3+ years UX/UI design experience",
            "Proficiency in Figma and Adobe Creative Suite",
            "Strong portfolio",
         ],
         benefits: [
            "Creative freedom",
            "Design conferences budget",
            "Remote work",
            "Health benefits",
         ],
         category: "Designing",
      },
      {
         title: "Backend Developer",
         company: "DataFlow Systems",
         location: "Remote",
         type: "Full-time",
         salary: "$85,000 - $120,000",
         tags: ["Node.js", "Python", "AWS"],
         postedDate: "3 days ago",
         logo: "https://readdy.ai/api/search-image?query=data%20systems%20company%20logo%20with%20green%20and%20blue%20colors%2C%20professional%20backend%20development%20branding%2C%20enterprise%20software%20emblem&width=80&height=80&seq=dataflow-logo&orientation=squarish",
         featured: true,
         website: "https://dataflow.example.com",
         description:
            "We need a skilled Backend Developer to architect and build scalable server-side applications.",
         requirements: [
            "4+ years backend development",
            "Experience with Node.js or Python",
            "AWS cloud experience",
         ],
         benefits: [
            "Stock options",
            "Learning budget",
            "Remote work",
            "Paid time off",
         ],
         category: "Development",
      },
      {
         title: "Product Manager",
         company: "InnovateLab",
         location: "Remote",
         type: "Full-time",
         salary: "$95,000 - $140,000",
         tags: ["Strategy", "Analytics", "Roadmap"],
         postedDate: "4 days ago",
         logo: "https://readdy.ai/api/search-image?query=innovation%20lab%20company%20logo%20with%20orange%20and%20purple%20gradients%2C%20modern%20product%20development%20branding%2C%20creative%20technology%20emblem&width=80&height=80&seq=innovatelab-logo&orientation=squarish",
         featured: false,
         website: "https://innovatelab.example.com",
         description:
            "Lead product strategy and development for our innovative SaaS platform.",
         requirements: [
            "5+ years product management experience",
            "Strong analytical skills",
            "Agile methodology experience",
         ],
         benefits: [
            "Equity package",
            "Unlimited PTO",
            "Remote work",
            "Team retreats",
         ],
         category: "Management",
      },
      {
         title: "DevOps Engineer",
         company: "CloudTech Solutions",
         location: "Remote",
         type: "Full-time",
         salary: "$100,000 - $150,000",
         tags: ["Docker", "Kubernetes", "CI/CD"],
         postedDate: "1 week ago",
         logo: "https://readdy.ai/api/search-image?query=cloud%20technology%20company%20logo%20with%20silver%20and%20blue%20colors%2C%20professional%20cloud%20computing%20branding%2C%20enterprise%20devops%20emblem&width=80&height=80&seq=cloudtech-logo&orientation=squarish",
         featured: true,
         website: "https://cloudtech.example.com",
         description:
            "Join our DevOps team to build and maintain cloud infrastructure for enterprise clients.",
         requirements: [
            "3+ years DevOps experience",
            "Docker and Kubernetes expertise",
            "CI/CD pipeline experience",
         ],
         benefits: [
            "Competitive salary",
            "Cloud certifications budget",
            "Remote work",
            "Health insurance",
         ],
         category: "Development",
      },
      {
         title: "Full Stack Developer",
         company: "StartupXYZ",
         location: "Remote",
         type: "Full-time",
         salary: "$85,000 - $115,000",
         tags: ["React", "Node.js", "MongoDB"],
         postedDate: "5 days ago",
         logo: "https://readdy.ai/api/search-image?query=modern%20startup%20company%20logo%20with%20vibrant%20colors%2C%20tech%20startup%20branding%2C%20innovative%20design%20emblem%20with%20clean%20background&width=80&height=80&seq=startupxyz-logo&orientation=squarish",
         featured: false,
         website: "https://startupxyz.example.com",
         description:
            "Be part of our growing startup and help build the next generation of web applications.",
         requirements: [
            "3+ years full-stack development",
            "MERN stack experience",
            "Startup experience preferred",
         ],
         benefits: [
            "Equity options",
            "Flexible schedule",
            "Remote work",
            "Learning opportunities",
         ],
         category: "Development",
      },
      {
         title: "Data Scientist",
         company: "DataCorp Analytics",
         location: "Remote",
         type: "Full-time",
         salary: "$100,000 - $150,000",
         tags: ["Python", "Machine Learning", "SQL"],
         postedDate: "1 week ago",
         logo: "https://readdy.ai/api/search-image?query=data%20analytics%20company%20logo%20with%20blue%20and%20green%20gradients%2C%20professional%20data%20science%20branding%2C%20corporate%20analytics%20emblem&width=80&height=80&seq=datacorp-logo&orientation=squarish",
         featured: true,
         website: "https://datacorp.example.com",
         description:
            "Apply advanced analytics and machine learning to solve complex business problems.",
         requirements: [
            "PhD in Data Science or related field",
            "Python and R expertise",
            "ML framework experience",
         ],
         benefits: [
            "Research budget",
            "Conference attendance",
            "Remote work",
            "Stock options",
         ],
         category: "Development",
      },
      {
         title: "Mobile App Developer",
         company: "AppForge Studio",
         location: "Remote",
         type: "Contract",
         salary: "$70,000 - $100,000",
         tags: ["React Native", "iOS", "Android"],
         postedDate: "3 days ago",
         logo: "https://readdy.ai/api/search-image?query=mobile%20app%20development%20studio%20logo%20with%20modern%20gradient%20colors%2C%20app%20development%20branding%2C%20creative%20mobile%20studio%20emblem&width=80&height=80&seq=appforge-logo&orientation=squarish",
         featured: false,
         website: "https://appforge.example.com",
         description:
            "Develop cross-platform mobile applications using React Native for various clients.",
         requirements: [
            "2+ years React Native experience",
            "iOS and Android development",
            "App Store deployment experience",
         ],
         benefits: [
            "Contract flexibility",
            "Project variety",
            "Remote work",
            "Competitive rates",
         ],
         category: "Development",
      },
      {
         title: "Content Marketing Manager",
         company: "ContentHub Media",
         location: "Remote",
         type: "Full-time",
         salary: "$60,000 - $85,000",
         tags: ["Content Strategy", "SEO", "Social Media"],
         postedDate: "2 days ago",
         logo: "https://readdy.ai/api/search-image?query=content%20marketing%20agency%20logo%20with%20orange%20and%20red%20gradients%2C%20media%20company%20branding%2C%20creative%20content%20studio%20emblem&width=80&height=80&seq=contenthub-logo&orientation=squarish",
         featured: true,
         website: "https://contenthub.example.com",
         description:
            "Lead content marketing strategy and execution for our growing media company.",
         requirements: [
            "4+ years content marketing experience",
            "SEO expertise",
            "Social media management skills",
         ],
         benefits: [
            "Creative projects",
            "Marketing budget",
            "Remote work",
            "Performance bonuses",
         ],
         category: "Marketing",
      },
      {
         title: "Cybersecurity Analyst",
         company: "SecureNet Solutions",
         location: "Remote",
         type: "Full-time",
         salary: "$95,000 - $130,000",
         tags: ["Security", "Penetration Testing", "Risk Assessment"],
         postedDate: "6 days ago",
         logo: "https://readdy.ai/api/search-image?query=cybersecurity%20company%20logo%20with%20dark%20blue%20and%20silver%20colors%2C%20security%20firm%20branding%2C%20professional%20cybersecurity%20emblem&width=80&height=80&seq=securenet-logo&orientation=squarish",
         featured: false,
         website: "https://securenet.example.com",
         description:
            "Protect our clients' digital assets by identifying and mitigating security threats.",
         requirements: [
            "3+ years cybersecurity experience",
            "Penetration testing skills",
            "Security certifications preferred",
         ],
         benefits: [
            "Security training budget",
            "Certification support",
            "Remote work",
            "Health benefits",
         ],
         category: "Development",
      },
   ];

   console.log("Starting to seed jobs data...");

   for (const job of jobsData) {
      try {
         const jobId = await addJob(job);
         if (jobId) {
            console.log(`Added job: ${job.title} at ${job.company}`);
         }
      } catch (error) {
         console.error(`Failed to add job: ${job.title}`, error);
      }
   }

   console.log("Finished seeding jobs data!");
};

// Function to call when you want to populate the database
export const initializeJobsData = () => {
   if (
      confirm("This will add sample jobs to your Firebase database. Continue?")
   ) {
      seedJobsData();
   }
};
