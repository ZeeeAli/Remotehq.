export const jobCategories = [
   {
      id: 1,
      name: "Development",
      icon: "ri-code-line",
      jobCount: 245,
      color: "bg-blue-500",
   },
   {
      id: 2,
      name: "Designing",
      icon: "ri-palette-line",
      jobCount: 156,
      color: "bg-purple-500",
   },
   {
      id: 3,
      name: "Accounting",
      icon: "ri-calculator-line",
      jobCount: 89,
      color: "bg-green-500",
   },
   {
      id: 4,
      name: "Marketing",
      icon: "ri-megaphone-line",
      jobCount: 178,
      color: "bg-orange-500",
   },
   {
      id: 5,
      name: "Management",
      icon: "ri-user-settings-line",
      jobCount: 134,
      color: "bg-red-500",
   },
];

export const recentJobs = [
   {
      id: 1,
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
   },
   {
      id: 2,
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
   },
   {
      id: 3,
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
   },
   {
      id: 4,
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
   },
   {
      id: 5,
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
   },
];

export const testimonials = [
   {
      id: 1,
      name: "Sarah Johnson",
      position: "Software Engineer at TechCorp",
      avatar:
         "https://readdy.ai/api/search-image?query=professional%20woman%20software%20engineer%20headshot%2C%20confident%20smile%2C%20business%20casual%20attire%2C%20modern%20office%20background%2C%20corporate%20portrait%20style&width=60&height=60&seq=sarah-avatar&orientation=squarish",
      content:
         "Jobsy helped me find my dream remote job in just 2 weeks. The platform is intuitive and connects you with top companies.",
      rating: 5,
   },
   {
      id: 2,
      name: "Mike Chen",
      position: "UX Designer at Design Studio",
      avatar:
         "https://readdy.ai/api/search-image?query=professional%20asian%20man%20designer%20headshot%2C%20friendly%20expression%2C%20creative%20professional%20attire%2C%20modern%20workspace%20background%2C%20corporate%20portrait&width=60&height=60&seq=mike-avatar&orientation=squarish",
      content:
         "Amazing platform! I love how easy it is to filter jobs by skills and location. Found my perfect remote position here.",
      rating: 5,
   },
   {
      id: 3,
      name: "Emily Rodriguez",
      position: "Marketing Manager at Growth Labs",
      avatar:
         "https://readdy.ai/api/search-image?query=professional%20latina%20woman%20marketing%20manager%20headshot%2C%20warm%20smile%2C%20professional%20business%20attire%2C%20office%20environment%20background&width=60&height=60&seq=emily-avatar&orientation=squarish",
      content:
         "The job matching algorithm is fantastic. Jobsy connected me with opportunities that perfectly matched my skills and career goals.",
      rating: 5,
   },
];

export const workflowSteps = [
   {
      id: 1,
      title: "Register Account",
      description:
         "Create your professional profile in minutes with our simple registration process",
      icon: "ri-user-add-line",
      color: "bg-green-500",
   },
   {
      id: 2,
      title: "Search Job",
      description:
         "Browse through thousands of remote job opportunities tailored to your skills",
      icon: "ri-search-line",
      color: "bg-blue-500",
   },

   {
      id: 3,
      title: "Apply for Dream Job",
      description:
         "Apply to your dream job with one click and start your remote career journey",
      icon: "ri-send-plane-line",
      color: "bg-orange-500",
   },
];

export const jobTypes = [
   "Full-time",
   "Part-time",
   "Contract",
   "Freelance",
   "Internship",
];

export const locations = [
   "Remote - Worldwide",
   "Remote - US Only",
   "Remote - EU Only",
   "Remote - Asia Pacific",
   "Hybrid",
   "New York, NY",
   "San Francisco, CA",
   "London, UK",
   "Berlin, Germany",
   "Toronto, Canada",
];
