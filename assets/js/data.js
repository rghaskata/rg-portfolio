
/*-----------------------------------*\
  #PORTFOLIO DATA
\*-----------------------------------*/

window.PORTFOLIO_DATA = {

   // Personal information
   personal: {
     name: "Rahul Ghaskata",
     designation: "Full Stack Developer",
     avatar: "./assets/images/my-avatar.png",
     favicon: "./assets/images/logo.ico",
     email: "rahulghaskata01@gmail.com",
     phone: "+91 9737661287",
     location: "Katargam, Surat, Gujarat, India - 395004",
     resume: "", // Add your resume PDF path here
     socialLinks: [
       {
         name: "LinkedIn",
         url: "https://linkedin.com/in/rghaskata",
         icon: "logo-linkedin"
       },
       {
         name: "GitHub",
         url: "https://github.com/rghaskata",
         icon: "logo-github"
       }
     ]
   },
 
   // About section
   about: {
     title: "About me",
     description: [
       `Full Stack Developer with 5+ years of professional experience designing, developing, and maintaining scalable, secure, high-performance web applications. Core expertise in Laravel, RESTful API development, React.js, Vue.js, MySQL, and PostgreSQL, with hands-on experience in custom Shopify app development, multi-tenant SaaS architecture, payment gateway and third-party API integrations, and analytics dashboards.`,
 
       `Experienced in end-to-end project ownership, from requirement analysis and architecture to development, deployment, and production support. Focused on building maintainable applications and delivering reliable solutions within deadlines.`
     ]
   },
 
   // Technical skills
   skills: [
     {
       category: "Backend",
       items: [
         "PHP",
         "Laravel",
         "RESTful APIs",
         "MVC Architecture",
         "API Authentication",
         "Queues & Background Jobs",
         "Cron Jobs",
         "Redis Caching",
         "CodeIgniter"
       ]
     },
     {
       category: "Frontend",
       items: [
         "React.js",
         "Vue.js",
         "JavaScript"
       ]
     },
     {
       category: "Databases",
       items: [
         "MySQL",
         "PostgreSQL",
         "Database Design",
         "Query Optimization",
         "Multi-Tenant Database Architecture"
       ]
     },
     {
       category: "E-commerce & Integrations",
       items: [
         "Shopify Custom App Development",
         "Shopify API & Webhooks",
         "Payment Gateway Integration (Stripe)",
         "Third-Party API Integration",
         "Google Maps Integration",
         "Push Notifications (FCM, OneSignal)"
       ]
     },
     {
       category: "Tools & Support",
       items: [
         "Git",
         "Docker",
         "Linux",
         "Nginx",
         "Supervisor"
       ]
     },
     {
       category: "Leadership & Delivery",
       items: [
         "Technical Leadership",
         "Team Coordination",
         "Client Communication",
         "Requirement Analysis",
         "Project Management"
       ]
     }
   ],
 
   // Languages
   languages: [
     "Gujarati",
     "Hindi",
     "English"
   ],
 
   // Work experience
   experience: [
     {
       designation: "Full Stack Developer",
       company: "Crawlapps Technologies",
       duration: "December 2023 - Present",
       technologies: [
         "Laravel",
         "React.js",
         "Vue.js",
         "MySQL",
         "PostgreSQL",
         "Redis",
         "Shopify API & Webhooks",
         "FCM",
         "OneSignal",
         "Git",
         "Docker",
         "Linux",
         "Nginx"
       ],
       responsibilities: [
         "Develop and maintain a Shopify app ecosystem on a Laravel multi-tenant architecture in which each store connects through its own dynamic database connection.",
         "Engineered push notification infrastructure using FCM and OneSignal, and built analytics dashboard systems.",
         "Implemented queues, background jobs, cron jobs, and Redis caching; worked across React.js, Vue.js, and PostgreSQL and managed multiple database environments.",
         "Resolve production issues, implement new features, and improve existing functionality in live applications using Git and Docker.",
         "Manage queue workers with Supervisor, install and configure server packages, and fix permission issues on Linux/Nginx servers.",
         "Coordinate with the team and clients to keep requirements clear and releases on time."
       ]
     },
 
     {
       designation: "Senior Laravel Developer",
       company: "Vraj Technosys",
       duration: "February 2023 - November 2023",
       technologies: [
         "Laravel",
         "Blade",
         "Vue.js",
         "JavaScript",
         "MySQL",
         "REST APIs"
       ],
       responsibilities: [
         "Worked on diverse projects including medicine ordering systems, sports venue booking platforms, and job management applications.",
         "Developed and integrated RESTful APIs to support application functionality and third-party integrations.",
         "Handled client communication, requirement analysis, and database operations; contributed to clean code, debugging, and performance improvements."
       ]
     },
 
     {
       designation: "PHP / Laravel Developer",
       company: "Gravity Infotech",
       duration: "August 2021 - January 2023",
       technologies: [
         "PHP",
         "Laravel",
         "MySQL",
         "Google Maps",
         "Payment Gateways",
         "REST APIs"
       ],
       responsibilities: [
         "Developed single and multi-owner food ordering platforms with order management, Google Maps-based live order tracking, and custom wallet management.",
         "Built service booking systems with configurable business hours and time-slot management.",
         "Integrated multiple payment gateways for secure online transactions; worked on backend, database management, and API integrations."
       ]
     }
   ],
 
   // Education
   education: [
     {
       degree: "Bachelor of Computer Applications (BCA)",
       institution: "Vivekanand College for Advanced Computer and Information Science",
       location: "Surat, Gujarat",
       duration: "2018 - 2021",
       result: "SGPA: 8.8/10"
     }
   ],
 
   // Portfolio projects
   projects: [
 
     {
       title: "Mobile App Builder - Shopify Sales Channel",
       company: "Crawlapps Technologies",
       category: "Shopify",
       image: "./assets/images/project-1.jpg",
       technologies: [
         "Laravel",
         "React.js",
         "MySQL",
         "REST APIs"
       ],
       description: `Architected and developed a multi-tenant Shopify application using Laravel, with centralized and store-specific MySQL databases, along with automated store onboarding covering database provisioning and product and collection synchronization. Developed user activity tracking and dynamic customer segmentation to enable behavior-based marketing, targeted notifications, and custom notification segments. Built interactive analytics dashboards with date-range comparisons, automated notifications, and dynamic product discount and inventory visibility features.`
     },
 
     {
       title: "Property Selling & Management System",
       company: "Crawlapps Technologies",
       category: "Web Application",
       image: "./assets/images/project-2.png",
       technologies: [
         "Laravel",
         "Vue.js",
         "MySQL",
         "REST APIs"
       ],
       description: `Enhanced an existing Laravel-based property management platform by implementing new features, fixing issues, and adapting workflows to client requirements. Implemented property deep links and location-based filtering using latitude, longitude, and configurable distance parameters. Optimized database queries and structures for property lead management and improved admin panel functionality with detailed property views.`
     },
 
     {
       title: "SaaS eCommerce Platform",
       company: "Crawlapps Technologies",
       category: "SaaS",
       image: "./assets/images/project-3.jpg",
       technologies: [
         "CodeIgniter",
         "PHP",
         "MySQL",
         "Stripe"
       ],
       description: `Took ownership of an incomplete CodeIgniter application, resolving architectural issues, missing features, and backend inconsistencies to make it production-ready. Improved database structure with proper indexing and foreign key relationships, while fixing API, validation, and error-handling issues. Implemented Stripe subscription and payment workflows with configurable platform commissions and a deferred settlement strategy to minimize unnecessary transaction and refund charges. Completed order processing workflows, tested core functionalities, and delivered the application as a working solution.`
     },
 
     {
       title: "Stock Management & Inventory System",
       company: "Crawlapps Technologies",
       category: "Web Application",
       image: "./assets/images/project-4.png",
       technologies: [
         "Laravel",
         "Vue.js",
         "MySQL",
         "REST APIs"
       ],
       description: `Enhanced a Laravel-based wholesale inventory system for AC spare parts, improving stock calculations and multi-location inventory management. Improved admin dashboards, role-based access, and order activity tracking for better inventory visibility and operational control. Enhanced master product and bundle product management, along with backend business logic, database structures, and Vue.js admin panel functionality.`
     },
 
     {
       title: "Medicine Ordering System",
       company: "Vraj Technosys",
       category: "Web Application",
       image: "./assets/images/project-5.png",
       technologies: [
         "Laravel",
         "JavaScript",
         "Vue.js",
         "MySQL",
         "REST APIs"
       ],
       description: `Web-based medicine ordering and management application with a companion Flutter mobile app. Responsible for backend development and REST API integration.`
     },
 
     {
       title: "Sports Venue Booking System",
       company: "Vraj Technosys",
       category: "Booking System",
       image: "./assets/images/project-6.png",
       technologies: [
         "Laravel",
         "JavaScript",
         "MySQL",
         "REST APIs"
       ],
       description: `Developed a booking system with ground and venue reservations, booking management, and streamlined application workflows.`
     },
 
     {
       title: "Grocery & Food Ordering Platform - SaaS",
       company: "Gravity Infotech",
       category: "SaaS",
       image: "./assets/images/project-7.png",
       technologies: [
         "Laravel",
         "MySQL",
         "Google Maps",
         "Payment Gateways"
       ],
       description: `Developed a single and multi-owner food and grocery ordering platform with Google Maps live tracking, custom wallet management, multiple payment gateways, and order processing, plus an analytics dashboard for revenue, profit, sales, vendor performance, customer insights, and financial reporting.`
     },
 
     {
       title: "Handyman / Service Booking Platform - SaaS",
       company: "Gravity Infotech",
       category: "SaaS",
       image: "./assets/images/project-8.jpg",
       technologies: [
         "Laravel",
         "JavaScript",
         "MySQL"
       ],
       description: `Developed a service booking platform with configurable working hours, time-slot scheduling, service management, subscription handling, role-based permissions, and an interactive dashboard for revenue and booking analytics.`
     },
 
     {
       title: "VCard Generator",
       company: "Gravity Infotech",
       category: "Web Application",
       image: "./assets/images/project-9.png",
       technologies: [
         "Laravel",
         "JavaScript",
         "MySQL"
       ],
       description: `Developed a dynamic VCard generator with drag-and-drop section management, customizable layouts, real-time previews, and an analytics dashboard tracking card visits, clicks, and engagement.`
     }
 
   ],
 
   // Contact section
   contact: {
     title: "Contact",
     mapQuery: "Katargam, Surat, Gujarat 395004, India",
     formEmail: "rahulghaskata01@gmail.com"
   }
 
 };
 