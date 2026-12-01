import { projectDetails } from "./projectDetails.js";

export const projects = [
  {
    wheelName: "ProjectFlow",
    title: "ProjectFlow",
    subtitle: "Enterprise Project & Workflow Management System",
    status: "Released — Public Beta",
    version: "v1.0.0-beta.1",
    license: "AGPL-3.0-only",
    category: "Full-Stack Enterprise Application",
    developmentCompany: "Arqeno",
    role: "Software Engineer | Full-Stack Developer",
    description: [
      "ProjectFlow is a multi-tenant enterprise project and workflow management platform designed to streamline organizational collaboration, project planning, task management and agile sprint execution through a centralized digital workspace.",
      "The platform combines a modern frontend with enterprise-grade backend architecture, secure authentication, organization-level access control, REST APIs and structured database management."
    ],
    technologyGroups: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { label: "Backend", items: ["Java", "Spring Boot", "Spring Security", "REST APIs"] },
      { label: "Database and Infrastructure", items: ["PostgreSQL", "Supabase", "Flyway", "Docker"] },
      { label: "Security", items: ["JWT Authentication", "OAuth 2.0 Resource Server", "ES256 Signature Verification", "Role-Based Access Control"] },
      { label: "Testing and CI", items: ["JUnit", "Spring Boot Integration Testing", "GitHub Actions"] }
    ],
    capabilities: [
      "Multi-tenant organization management",
      "Organization membership and invitations",
      "Role-based access control",
      "Project and task management",
      "Task assignments and priorities",
      "Task comments and watchers",
      "Agile backlog and sprint planning",
      "Sprint lifecycle management",
      "Team messaging",
      "Project analytics",
      "Secure authentication and authorization",
      "Structured database migrations",
      "Automated backend testing"
    ],
    action: { type: "arqeno", url: "https://arqeno.work/products/projectflow/" },
    repository: "https://github.com/kaviigfr/ProjectFlow",
    release: "https://github.com/kaviigfr/ProjectFlow/releases/tag/v1.0.0-beta.1"
  },
  {
    wheelName: "ProjectFlow-QA",
    title: "ProjectFlow-QA",
    status: "Released",
    version: "v1.0.0",
    license: "MIT applies only to five framework files.",
    description: "A software quality engineering project for ProjectFlow covering functional and regression testing, browser and API automation, database validation, and performance and security testing.",
    tech: [
      "Playwright", "Selenium", "Postman", "Newman", "REST Assured", "JUnit 5",
      "Mockito", "Apache JMeter", "OWASP ZAP", "PostgreSQL", "GitHub Actions"
    ],
    testingValidation: [
      "24 mapped requirements and 27 designed manual test cases",
      "19 full and 5 partial automated requirement mappings",
      "Functional and regression testing",
      "Browser and API automation",
      "Database validation",
      "Performance and security testing",
      "Six passing database-free GitHub Actions CI jobs"
    ],
    repository: "https://github.com/kaviigfr/ProjectFlow-QA",
    release: "https://github.com/kaviigfr/ProjectFlow-QA/releases/tag/v1.0.0",
    image: "/projects/projectflow.jpg"
  },
  {
    wheelName: "Dorm Maintenance",
    title: "Dorm Maintenance System",
    tech: ["Java", "Swing", "MySQL"],
    description:
      "A desktop application designed to streamline the process of handling maintenance requests in dormitories.",
    action: { type: "github", url: "https://github.com/kaviigfr/Dorms_MaintenanceS" }
  },
  {
    wheelName: "Inventory System",
    title: "Inventory and Order Management System",
    tech: ["Python", "Django", "HTML"],
    description:
      "A full-featured system built for grocery store operations, managing inventory, suppliers, customer orders and staff roles with efficiency and precision.",
    action: { type: "github", url: "https://github.com/kaviigfr/project_class" }
  },
  {
    wheelName: "Results Management",
    title: "Results Management System",
    tech: ["Python", "Tkinter", "SQLite"],
    description:
      "A student results management system for recording marks, grades and feedback while allowing students and parents to view academic results and report cards.",
    action: { type: "github", url: "https://github.com/kaviigfr/RMS" }
  },
  {
    wheelName: "LocalHub",
    title: "LocalHub",
    tech: ["Laravel", "React", "MySQL"],
    description:
      "A community marketplace and freelance platform where users can buy and sell items, offer services, communicate with each other, manage listings and reviews, and use role-based features.",
    action: { type: "github", url: "https://github.com/kaviigfr/localhub" }
  },
  {
    wheelName: "LocalHub DB",
    title: "LocalHub — DB Edition",
    tech: ["Node.js", "Express", "PostgreSQL"],
    description:
      "A database-focused version of LocalHub featuring PostgreSQL procedures, transactions, functions, triggers, indexing, role-based access, messaging, listings and reviews.",
    action: { type: "github", url: "https://github.com/kaviigfr/localhub-db" }
  },
  {
    wheelName: "Moodflix",
    title: "Moodflix",
    tech: ["React", "Vite", "API"],
    description:
      "A movie discovery experience built around mood-based browsing, allowing users to explore films through a modern and interactive interface.",
    action: { type: "github", url: "https://github.com/kavijfrBackup/Moodflix" }
  },
  {
    wheelName: "GitHub Viewer",
    title: "GitHub Account Viewer",
    tech: ["React", "GitHub REST API"],
    description:
      "A React app that looks up any GitHub username and displays their profile and recent repositories, styled as an interactive git-log timeline with language-colored commit dots. Built with component-based architecture using SearchBar, ProfileCard, RepoList and RepoRow, with React hooks handling async API calls, loading states and error handling.",
    action: { type: "github", url: "https://github.com/kavijfrBackup/github-account-viewer" }
  }
];


const securityProjects = [
  {
    "wheelName": "AWS Security Lab",
    "title": "AWS Security Lab",
    "subtitle": "Cloud Security Engineering, Monitoring & Incident Response",
    "category": "Cloud Security Engineering",
    "developmentModel": "Personal Security Research Lab",
    "role": "Cloud Security Engineering | Infrastructure Security",
    "description": [
      "A hands-on cloud security engineering project focused on designing, securing, monitoring and troubleshooting a production-style AWS environment.",
      "The project demonstrates network segmentation, identity and access management, Linux hardening, private workload administration, security monitoring and incident response through practical implementation and validation."
    ],
    "technologyGroups": [
      {
        "label": "Cloud Infrastructure",
        "items": [
          "Amazon VPC",
          "Amazon EC2",
          "Amazon S3",
          "VPC Endpoints"
        ]
      },
      {
        "label": "Identity and Access Management",
        "items": [
          "AWS IAM",
          "AWS STS",
          "AWS Systems Manager"
        ]
      },
      {
        "label": "Monitoring and Detection",
        "items": [
          "AWS CloudTrail",
          "Amazon CloudWatch",
          "VPC Flow Logs",
          "CloudWatch Logs Insights",
          "Amazon SNS"
        ]
      },
      {
        "label": "Operating System and Networking",
        "items": [
          "Amazon Linux 2023",
          "Apache",
          "SSH",
          "firewalld",
          "TCP/IP"
        ]
      }
    ],
    "capabilities": [
      "Custom VPC with public and private subnet segmentation",
      "Public and private EC2 workload deployment",
      "Private instance administration through SSM Session Manager",
      "IAM least-privilege policy validation",
      "Restricted S3 gateway endpoint policies",
      "Linux operating system hardening",
      "CloudTrail security auditing",
      "Network traffic analysis using VPC Flow Logs",
      "Automated rejected SSH detection",
      "CloudWatch alarms and SNS email notifications"
    ],
    "securityImplementation": [
      "Restricted administrative SSH access to trusted sources during testing.",
      "Disabled password authentication and direct root SSH login.",
      "Removed SSH access to the private workload in favor of SSM Session Manager.",
      "Used temporary IAM role credentials instead of embedded AWS credentials.",
      "Enforced bucket-specific permissions at both IAM and VPC endpoint layers.",
      "Validated authorized access and denial of unauthorized operations."
    ],
    "architecture": [
      "Custom VPC: 10.0.0.0/16",
      "Public subnet: 10.0.1.0/24",
      "Private subnet: 10.0.2.0/24",
      "Internet Gateway and public route table",
      "Public Apache web server",
      "Private EC2 workload without a public IPv4 address",
      "SSM interface endpoints and S3 gateway endpoint",
      "CloudWatch monitoring and SNS notification pipeline"
    ],
    "incidents": [
      {
        "title": "Overly Permissive SSH Security Group",
        "description": "Investigated a controlled security group misconfiguration using CloudTrail event records and remediated it by restricting administrative access to a trusted source."
      },
      {
        "title": "SSH Connectivity and ISP Egress Troubleshooting",
        "description": "Diagnosed an SSH connectivity failure using VPC Flow Logs, identified an ISP egress IP mismatch and restored connectivity through a corrected security group rule."
      }
    ],
    "action": {
      "type": "github",
      "url": "https://github.com/kavijfrBackup/aws-security-lab"
    }
  },
  {
    "wheelName": "Terraform Lab",
    "title": "Terraform Security Lab",
    "subtitle": "Secure AWS Infrastructure Provisioning with Terraform",
    "category": "Infrastructure as Code",
    "developmentModel": "Personal Cloud Engineering Lab",
    "role": "Cloud Infrastructure Engineering | Infrastructure as Code",
    "description": [
      "An Infrastructure as Code project that translates a manually configured AWS security architecture into reproducible infrastructure using Terraform.",
      "The project focuses on secure cloud networking, private workload administration, IAM-based access management and repeatable infrastructure provisioning through declarative configuration."
    ],
    "technologyGroups": [
      {
        "label": "Infrastructure as Code",
        "items": [
          "Terraform",
          "HCL",
          "AWS Provider"
        ]
      },
      {
        "label": "Cloud Infrastructure",
        "items": [
          "Amazon VPC",
          "Amazon EC2",
          "Security Groups",
          "Route Tables"
        ]
      },
      {
        "label": "Security and Connectivity",
        "items": [
          "AWS IAM",
          "AWS Systems Manager",
          "AWS PrivateLink",
          "VPC Interface Endpoints"
        ]
      },
      {
        "label": "Version Control",
        "items": [
          "Git",
          "GitHub"
        ]
      }
    ],
    "capabilities": [
      "Declarative AWS infrastructure provisioning",
      "Public and private subnet deployment",
      "Public and private EC2 instance provisioning",
      "IAM role configuration for Systems Manager",
      "Private SSM connectivity through interface endpoints",
      "Terraform formatting and configuration validation",
      "Infrastructure planning and deployment",
      "Private workload connectivity validation",
      "Repeatable infrastructure lifecycle workflow"
    ],
    "securityImplementation": [
      "Private EC2 instance deployed without a public IPv4 address.",
      "Public instance administrative SSH restricted to a trusted CIDR.",
      "Private administration through SSM Session Manager.",
      "IAM-based Systems Manager permissions.",
      "Private connectivity through SSM interface endpoints.",
      "Sensitive variable files, private keys and Terraform state excluded from version control."
    ],
    "architecture": [
      "Custom VPC: 10.0.0.0/16",
      "Public subnet: 10.0.1.0/24",
      "Private subnet: 10.0.2.0/24",
      "Internet Gateway and public route table",
      "Public and private EC2 instances",
      "IAM role and security groups",
      "SSM, SSMMessages and EC2Messages interface endpoints"
    ],
    "action": {
      "type": "github",
      "url": "https://github.com/kavijfrBackup/aws-security-lab-terrafor"
    }
  }
];

const cardMetadata = [
  ["projectflow", "Enterprise SaaS", "workflow", 780],
  ["projectflow-qa", "Software Quality Engineering", "shield", 780],
  ["dorm-maintenance", "Desktop Application", "building", 560],
  ["inventory-management", "Business Management", "package", 680],
  ["results-management", "Educational Software", "graduation", 580],
  ["localhub", "Marketplace Platform", "store", 760],
  ["localhub-db", "Database Engineering", "database", 640],
  ["moodflix", "Entertainment", "film", 740],
  ["github-viewer", "Developer Tool", "github", 560],
  ["aws-security-lab", "Cloud Security", "shield", 780],
  ["terraform-lab", "Infrastructure as Code", "cloud", 650]
];

export const sandboxProjects = [
  ...projects,
  ...securityProjects
].map((project, index) => {
  const [slug, category, icon, height] = cardMetadata[index];

  return {
    ...project,
    ...projectDetails[slug],
    slug,
    cardCategory: category,
    icon,
    image: project.image ?? `/projects/${slug}.jpg`,
    width: 600,
    height
  };
});
