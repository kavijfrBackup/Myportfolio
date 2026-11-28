export const projectDetails = {

  "projectflow": {
    problemStatement: [
      "Organizations often rely on disconnected tools for project planning, task management and team collaboration.",
      "ProjectFlow addresses this problem through a centralized multi-tenant workspace with organization-level access control and agile project management."
    ],
    architecture: [
      "Next.js and React frontend with TypeScript",
      "Spring Boot REST API backend",
      "Multi-tenant organization-scoped data model",
      "Supabase authentication integration",
      "OAuth 2.0 Resource Server architecture",
      "PostgreSQL relational database",
      "Flyway version-controlled database migrations",
      "Docker-based local database environment"
    ],
    securityImplementation: [
      "ES256 JWT signature verification",
      "JWT issuer, audience and expiration validation",
      "Stateless bearer-token authentication",
      "Organization-level role-based access control",
      "Organization membership and invitation workflows",
      "Configured cross-origin resource sharing"
    ],
    engineeringHighlights: [
      "Multi-tenant SaaS architecture",
      "Separation of frontend and backend responsibilities",
      "Self-service organization creation",
      "Agile backlog and sprint lifecycle management",
      "Version-controlled relational database schema",
      "RESTful API development",
      "Collaborative task management"
    ],
    testingValidation: [
      "JUnit backend testing",
      "Spring Boot integration testing",
      "Invalid JWT signature rejection tests",
      "JWT issuer and audience validation tests",
      "Sprint lifecycle integration tests",
      "Actuator health endpoint verification",
      "Local PostgreSQL migration validation"
    ]
  },

  "dorm-maintenance": {
    subtitle: "Residential Maintenance & Service Request Management",
    role: "Desktop Application Development | Database Integration",
    description: [
      "A role-based desktop application designed to centralize maintenance request management within student accommodation environments.",
      "The system connects students, maintenance technicians and administrators through a structured workflow covering request submission, technician assignment, progress tracking and resolution."
    ],
    problemStatement: [
      "Manual maintenance reporting can make it difficult to track unresolved issues, assign responsibilities and communicate progress.",
      "The application addresses this problem through a centralized digital maintenance management workflow."
    ],
    technologyGroups: [
      { label: "Application Development", items: ["Java", "Java Swing"] },
      { label: "Database", items: ["MySQL", "JDBC", "SQL"] },
      { label: "Architecture", items: ["MVC", "Object-Oriented Programming"] }
    ],
    architecture: [
      "MVC-oriented application structure",
      "Swing-based presentation layer",
      "Controller-based application navigation",
      "JDBC database connection utility",
      "MySQL relational database",
      "Separate interfaces for students, technicians and administrators"
    ],
    capabilities: [
      "Role-based login and interface navigation",
      "Maintenance request submission",
      "Photo attachments for maintenance issues",
      "Technician assignment",
      "Assigned task management",
      "Request status tracking",
      "Administrative monitoring dashboard"
    ],
    engineeringHighlights: [
      "Separation of interface, control and database connectivity responsibilities",
      "Relational database integration through JDBC",
      "Structured request lifecycle: Open, In Progress and Closed",
      "Role-specific workflows for different system users"
    ]
  },

  "inventory-management": {
    subtitle: "Retail Inventory, Supplier & Order Management",
    role: "Web Application Development | Business Systems Engineering",
    description: [
      "A Django-based business management application designed to support grocery store operations through centralized inventory, supplier, employee and order management.",
      "The project explores relational data modeling, server-rendered web interfaces and structured business workflows using the Django framework."
    ],
    problemStatement: [
      "Managing inventory, suppliers and orders independently can create inconsistent records and inefficient retail operations.",
      "The system brings these business entities together within a centralized management application."
    ],
    technologyGroups: [
      { label: "Backend", items: ["Python", "Django"] },
      { label: "Frontend", items: ["HTML", "Django Templates"] },
      { label: "Data Management", items: ["Django ORM", "Database Migrations", "Relational Data Modeling"] }
    ],
    architecture: [
      "Django model-template-view application structure",
      "Model-based representation of business entities",
      "URL routing and view-based request processing",
      "Forms and filtering modules",
      "Server-rendered management interfaces",
      "Versioned database schema migrations"
    ],
    capabilities: [
      "Inventory item management",
      "Item category management",
      "Measurement unit management",
      "Supplier information management",
      "Supplier-item relationships",
      "Order and order-item management",
      "Employee management",
      "Stock tracking",
      "Documented user authentication and role-based access"
    ],
    engineeringHighlights: [
      "Relational modeling of inventory and business entities",
      "Separation of forms, models, views and templates",
      "Incremental database schema development",
      "Dedicated management interfaces for business operations",
      "Structured handling of supplier and order relationships"
    ]
  },

  "results-management": {
    subtitle: "Academic Results & Student Performance Management",
    role: "Python Application Development | Data Management",
    description: [
      "A Python-based academic management application focused on simplifying the recording, calculation and presentation of student results.",
      "The project addresses educational record management through structured student information, subject scores, grading workflows and academic performance reporting."
    ],
    problemStatement: [
      "Manual result processing can introduce calculation errors, inconsistent records and delays in communicating academic performance.",
      "The project aims to simplify these processes through centralized academic data management."
    ],
    technologyGroups: [
      { label: "Application Development", items: ["Python"] },
      { label: "Engineering Concepts", items: ["Data Management", "Modular Programming", "Business Logic"] }
    ],
    architecture: [
      "Python application entry point",
      "Separate database module",
      "Application logic for academic record processing"
    ],
    capabilities: [
      "Student record management",
      "Subject score entry",
      "Grade calculation using predefined criteria",
      "Academic result presentation",
      "Student search and filtering"
    ],
    engineeringHighlights: [
      "Separation of database-related code from the application entry point",
      "Application of programming logic to academic grading",
      "Structured representation of student and subject information",
      "Reduction of repetitive manual result-processing tasks"
    ]
  },

  "localhub": {
    subtitle: "Community Marketplace & Freelance Services Platform",
    role: "Full-Stack Web Development | Platform Engineering",
    description: [
      "A community-focused marketplace and freelance services platform that enables users to publish product listings, offer professional services, communicate with other users and participate in a review-based marketplace.",
      "The application combines a Laravel backend with React-based interfaces and relational database management, bringing marketplace functionality, account management and administrative operations into a unified web platform."
    ],
    problemStatement: [
      "Local buyers, sellers and independent service providers often rely on disconnected platforms for product discovery, freelance opportunities and communication.",
      "LocalHub brings these interactions together within a community-oriented digital marketplace."
    ],
    technologyGroups: [
      { label: "Frontend", items: ["React", "JavaScript", "Tailwind CSS", "Inertia.js", "Vite"] },
      { label: "Backend", items: ["PHP", "Laravel"] },
      { label: "Database", items: ["MySQL", "Laravel Migrations", "Eloquent Models"] },
      { label: "Authentication", items: ["Google OAuth", "Laravel Authentication", "Role Permissions"] },
      { label: "Testing", items: ["Laravel Feature Tests", "Unit Test Structure"] }
    ],
    architecture: [
      "Laravel controller-based backend",
      "React pages and reusable interface components",
      "Inertia-based frontend and backend integration",
      "Eloquent models for users, listings, gigs, messages and reviews",
      "Database migrations and role seeders",
      "Separate guest, authenticated and administrator layouts"
    ],
    capabilities: [
      "User registration and authentication",
      "Google account authentication",
      "Marketplace listing creation and browsing",
      "Freelance gig creation and discovery",
      "User messaging and conversation interfaces",
      "Marketplace reviews",
      "Profile and account management",
      "Administrative dashboard",
      "Password recovery and email verification workflows"
    ],
    securityImplementation: [
      "Dedicated authentication controllers and request classes",
      "Google OAuth integration",
      "Role and permission database structures",
      "Password reset and password confirmation workflows",
      "Email verification functionality"
    ],
    engineeringHighlights: [
      "Integration of Laravel and React through Inertia",
      "Reusable frontend components and layout separation",
      "Domain-specific controllers and database models",
      "Versioned database schema migrations",
      "Role seeding and structured application configuration"
    ],
    testingValidation: [
      "Authentication feature test files",
      "Registration and email verification test files",
      "Password reset and password update test files",
      "Profile management test files",
      "Unit and feature testing structure"
    ]
  },

  "localhub-db": {
    subtitle: "Relational Database Engineering & Marketplace Data Management",
    role: "Backend Development | Database Engineering",
    description: [
      "A database-oriented implementation of the LocalHub marketplace concept, focused on relational data management and database-level business logic.",
      "The project explores how a Node.js application can interact with PostgreSQL to support structured marketplace operations and maintain consistent application data."
    ],
    problemStatement: [
      "Marketplace systems require reliable relationships between users, listings, services, messages and reviews.",
      "This project focuses on the database engineering principles needed to represent and manage those relationships."
    ],
    technologyGroups: [
      { label: "Backend", items: ["Node.js", "Express.js"] },
      { label: "Presentation", items: ["EJS"] },
      { label: "Database", items: ["PostgreSQL", "SQL"] },
      { label: "Database Concepts", items: ["Transactions", "Stored Procedures", "Functions", "Triggers", "Indexing"] }
    ],
    architecture: [
      "Node.js application entry point",
      "Separate database connection module",
      "Server-side application and presentation structure",
      "PostgreSQL-oriented relational data layer"
    ],
    capabilities: [
      "Marketplace data management",
      "Listing and review data workflows",
      "User and messaging data management",
      "Database-level business logic"
    ],
    engineeringHighlights: [
      "Separation of application and database connectivity",
      "Exploration of relational database design",
      "Database transaction and consistency concepts",
      "SQL functions, procedures and triggers",
      "Indexing and database access-control concepts"
    ]
  },

  "moodflix": {
    subtitle: "Mood-Based Movie Discovery Experience",
    role: "Frontend Development | API Integration",
    description: [
      "An interactive movie discovery application designed around the idea of exploring films according to a user's mood.",
      "The project combines React-based interface development with movie data integration to create a more personalized approach to entertainment discovery."
    ],
    problemStatement: [
      "Traditional movie browsing often requires users to search through extensive catalogs or predefined genres.",
      "Moodflix explores a discovery experience centered around how the user feels rather than only what title they are searching for."
    ],
    technologyGroups: [
      { label: "Frontend", items: ["React", "JavaScript", "CSS"] },
      { label: "Development Tools", items: ["Vite", "ESLint", "npm"] },
      { label: "Integration", items: ["Movie Data API"] }
    ],
    architecture: [
      "React-based client application",
      "Application entry point and main interface component",
      "Vite development and build environment",
      "External movie data integration"
    ],
    capabilities: [
      "Mood-based movie exploration",
      "Interactive movie discovery interface",
      "Movie information presentation",
      "API-driven content discovery"
    ],
    engineeringHighlights: [
      "Client-side application development using React",
      "Integration of external data into a user-facing interface",
      "User experience design around mood-based discovery",
      "Modern frontend development tooling"
    ]
  },

  "github-viewer": {
    subtitle: "GitHub Profile Explorer & Repository Visualization",
    role: "Frontend Development | REST API Integration",
    description: [
      "A React-based developer utility that retrieves public GitHub account information and recent repositories through the GitHub REST API.",
      "The application presents developer information through a terminal-inspired interface and an interactive Git-style repository timeline, combining API integration with developer-oriented interface design."
    ],
    problemStatement: [
      "Developer profiles and repository information can be distributed across multiple GitHub pages.",
      "The application provides a focused interface for quickly exploring public developer information and recent repositories."
    ],
    technologyGroups: [
      { label: "Frontend", items: ["React", "JavaScript", "CSS"] },
      { label: "API Integration", items: ["GitHub REST API", "JSON", "Asynchronous Requests"] },
      { label: "Development Tools", items: ["Vite", "npm"] }
    ],
    architecture: [
      "Client-side React application",
      "Component-based search and profile interfaces",
      "Direct integration with the public GitHub REST API",
      "Asynchronous data retrieval and interface state management",
      "Backend-free application architecture"
    ],
    capabilities: [
      "GitHub username search",
      "Public developer profile retrieval",
      "Recent repository discovery",
      "Git-log-inspired repository timeline",
      "Language-colored repository indicators",
      "Loading and error states"
    ],
    engineeringHighlights: [
      "REST API integration without a dedicated backend",
      "Component-based interface organization",
      "Asynchronous API request handling",
      "Dynamic rendering of external JSON data",
      "Developer-oriented terminal interface design",
      "Awareness of unauthenticated GitHub API rate limits"
    ]
  }
};
