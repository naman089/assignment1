const jobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "Stripe",
    companyInitials: "ST",
    companyColor: "#635BFF",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Senior",
    salaryNum: 185000,
    salary: "$165k – $185k / yr",
    category: "Engineering",
    skills: ["React", "TypeScript", "CSS", "GraphQL", "Figma"],
    posted: "2026-03-10",
    description:
      "Join Stripe's frontend platform team to build the financial infrastructure of the internet. You'll craft pixel-perfect, accessible UIs used by millions of businesses worldwide, collaborating closely with design and backend engineers.",
    responsibilities: [
      "Build and maintain scalable React component libraries consumed across Stripe products",
      "Lead technical design reviews and mentor junior engineers",
      "Partner with designers to translate Figma mocks into production-ready code",
      "Drive performance improvements and accessibility audit remediations",
      "Contribute to Stripe's open-source design system"
    ],
    requirements: [
      "5+ years of frontend engineering experience",
      "Expert-level React and TypeScript skills",
      "Deep understanding of browser rendering and CSS performance",
      "Experience with accessibility standards (WCAG 2.1 AA)",
      "Strong communication and collaboration skills"
    ]
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "Notion",
    companyInitials: "NO",
    companyColor: "#000000",
    location: "New York, NY",
    type: "Full-time",
    workMode: "Remote",
    experience: "Mid",
    salaryNum: 155000,
    salary: "$130k – $155k / yr",
    category: "Engineering",
    skills: ["Node.js", "React", "PostgreSQL", "Redis", "AWS"],
    posted: "2026-03-09",
    description:
      "Notion is looking for a Full Stack Engineer to help millions of people organize their work and life. You'll work across the entire stack, from database queries to React components, shipping features that delight users every day.",
    responsibilities: [
      "Design and implement end-to-end product features for web and desktop clients",
      "Optimize database queries and backend APIs for scale",
      "Write comprehensive tests and maintain high code quality standards",
      "Participate in on-call rotation and incident response",
      "Collaborate with product managers to refine requirements"
    ],
    requirements: [
      "3–5 years of full stack experience",
      "Proficiency in Node.js and React",
      "Experience with PostgreSQL and caching strategies",
      "Familiarity with cloud infrastructure (AWS or GCP)",
      "Strong problem-solving and debugging skills"
    ]
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Figma",
    companyInitials: "FG",
    companyColor: "#F24E1E",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    experience: "Mid",
    salaryNum: 140000,
    salary: "$120k – $140k / yr",
    category: "Design",
    skills: ["Figma", "Prototyping", "User Research", "Design Systems", "Accessibility"],
    posted: "2026-03-08",
    description:
      "Figma is hiring a UI/UX Designer to shape the future of collaborative design tooling. You'll craft intuitive experiences that empower millions of designers, developers, and teams to create together in real time.",
    responsibilities: [
      "Own end-to-end design from discovery to delivery for key product areas",
      "Conduct user research, usability studies, and synthesize insights",
      "Create wireframes, interactive prototypes, and pixel-perfect specs",
      "Collaborate with engineering on feasibility and implementation details",
      "Contribute to and evolve Figma's design system"
    ],
    requirements: [
      "3+ years of product design experience",
      "Expert proficiency in Figma",
      "Portfolio demonstrating strong visual and interaction design",
      "Experience conducting user research and translating insights into design decisions",
      "Familiarity with design systems and component-driven design"
    ]
  },
  {
    id: 4,
    title: "Backend Engineer – Infrastructure",
    company: "Vercel",
    companyInitials: "VC",
    companyColor: "#000000",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    experience: "Senior",
    salaryNum: 200000,
    salary: "$170k – $200k / yr",
    category: "Engineering",
    skills: ["Go", "Kubernetes", "Docker", "Terraform", "AWS"],
    posted: "2026-03-07",
    description:
      "Vercel's infrastructure team is responsible for the platform that powers millions of deployments per day. As a Backend Infrastructure Engineer you'll design and scale the systems that make global edge deployments instant and reliable.",
    responsibilities: [
      "Design and operate distributed infrastructure at global scale",
      "Build internal tooling for deployment pipelines and observability",
      "Investigate and resolve production incidents with a focus on reliability",
      "Drive infrastructure cost efficiency without sacrificing performance",
      "Mentor engineers on distributed systems best practices"
    ],
    requirements: [
      "5+ years of backend or infrastructure engineering",
      "Strong proficiency in Go or Rust",
      "Deep experience with Kubernetes and container orchestration",
      "Understanding of networking concepts (TCP/IP, DNS, TLS, HTTP/2)",
      "Experience with Terraform and infrastructure-as-code"
    ]
  },
  {
    id: 5,
    title: "Product Manager",
    company: "Linear",
    companyInitials: "LN",
    companyColor: "#5E6AD2",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Mid",
    salaryNum: 160000,
    salary: "$140k – $160k / yr",
    category: "Product",
    skills: ["Product Strategy", "Roadmapping", "Agile", "Data Analysis", "SQL"],
    posted: "2026-03-06",
    description:
      "Linear is building the next generation of software project management. As a Product Manager you'll work directly with founders and engineers to shape the product roadmap and deliver exceptional experiences to software teams worldwide.",
    responsibilities: [
      "Define and own the roadmap for core product areas",
      "Write clear, thorough product specs and success metrics",
      "Work closely with design and engineering from concept through launch",
      "Analyze usage data to identify opportunities and measure impact",
      "Gather and synthesize customer feedback through interviews and surveys"
    ],
    requirements: [
      "3–6 years of product management experience at a B2B SaaS company",
      "Strong analytical skills and comfort with SQL",
      "Excellent written and verbal communication",
      "Ability to work autonomously in a fast-moving startup environment",
      "Experience shipping 0-to-1 features"
    ]
  },
  {
    id: 6,
    title: "Junior Frontend Developer",
    company: "Loom",
    companyInitials: "LM",
    companyColor: "#625DF5",
    location: "Austin, TX",
    type: "Full-time",
    workMode: "On-site",
    experience: "Junior",
    salaryNum: 85000,
    salary: "$70k – $85k / yr",
    category: "Engineering",
    skills: ["JavaScript", "React", "HTML", "CSS", "Git"],
    posted: "2026-03-05",
    description:
      "Loom is hiring a Junior Frontend Developer to join our web team. You'll work on the video messaging product used by over 25 million people, building features and fixing bugs under the guidance of senior engineers.",
    responsibilities: [
      "Implement UI components from Figma designs using React",
      "Write unit and integration tests for new features",
      "Fix bugs and improve performance in existing codebase",
      "Participate in code reviews and team rituals",
      "Document your work clearly in pull request descriptions"
    ],
    requirements: [
      "1+ year of professional or project-based frontend experience",
      "Solid understanding of HTML, CSS, and JavaScript fundamentals",
      "Experience with React (hooks, state management basics)",
      "Comfortable with Git workflows",
      "Eagerness to learn and receive feedback"
    ]
  },
  {
    id: 7,
    title: "Data Engineer",
    company: "Snowflake",
    companyInitials: "SN",
    companyColor: "#29B5E8",
    location: "Seattle, WA",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Mid",
    salaryNum: 165000,
    salary: "$145k – $165k / yr",
    category: "Data",
    skills: ["Python", "SQL", "dbt", "Airflow", "Snowflake"],
    posted: "2026-03-04",
    description:
      "Snowflake is looking for a Data Engineer to build and maintain the data pipelines that power our internal analytics and AI products. You'll work with petabyte-scale datasets inside the same platform we sell to the world.",
    responsibilities: [
      "Design and build robust ELT pipelines using dbt and Airflow",
      "Maintain and improve Snowflake data warehouse schemas",
      "Partner with analytics engineers and data scientists on model development",
      "Monitor pipeline health and implement alerting strategies",
      "Document data lineage and contribute to the data catalog"
    ],
    requirements: [
      "3+ years of data or software engineering experience",
      "Strong SQL and Python skills",
      "Experience with dbt and workflow orchestration (Airflow, Prefect, etc.)",
      "Familiarity with cloud data warehouses (Snowflake preferred)",
      "Understanding of data modeling concepts (star schema, data vault)"
    ]
  },
  {
    id: 8,
    title: "DevOps / SRE Engineer",
    company: "PagerDuty",
    companyInitials: "PD",
    companyColor: "#06AC38",
    location: "Toronto, Canada",
    type: "Full-time",
    workMode: "Remote",
    experience: "Senior",
    salaryNum: 175000,
    salary: "$150k – $175k / yr",
    category: "Engineering",
    skills: ["Kubernetes", "Terraform", "Python", "Prometheus", "Linux"],
    posted: "2026-03-03",
    description:
      "PagerDuty's SRE team keeps the world's most critical operations platforms running 24/7. As an SRE Engineer you'll own reliability initiatives, build automation that reduces toil, and respond to incidents at scale.",
    responsibilities: [
      "Manage and scale Kubernetes clusters across multiple cloud regions",
      "Build and maintain CI/CD pipelines and release automation",
      "Implement SLOs, SLIs, and alerting strategies using Prometheus and Grafana",
      "Conduct blameless post-mortems and drive reliability improvements",
      "Automate repetitive operational tasks using Python and shell scripting"
    ],
    requirements: [
      "4+ years of DevOps or SRE experience",
      "Expert-level Kubernetes administration",
      "Strong infrastructure-as-code skills (Terraform)",
      "Experience with observability tooling (Prometheus, Grafana, Datadog)",
      "On-call experience and comfort with incident management"
    ]
  },
  {
    id: 9,
    title: "Machine Learning Engineer",
    company: "Hugging Face",
    companyInitials: "HF",
    companyColor: "#FFD21E",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    experience: "Senior",
    salaryNum: 210000,
    salary: "$180k – $210k / yr",
    category: "AI / ML",
    skills: ["Python", "PyTorch", "Transformers", "CUDA", "MLflow"],
    posted: "2026-03-02",
    description:
      "Hugging Face is the home of open-source AI. As an ML Engineer you'll train, fine-tune, and deploy state-of-the-art transformer models, contribute to the Transformers library, and help shape the future of open AI tooling.",
    responsibilities: [
      "Train and fine-tune large language models on distributed GPU clusters",
      "Contribute to the open-source Transformers and Diffusers libraries",
      "Design inference optimization pipelines (quantization, distillation)",
      "Collaborate with the research team to productionize novel architectures",
      "Write technical blog posts and documentation for the developer community"
    ],
    requirements: [
      "4+ years of ML engineering or research experience",
      "Deep expertise in PyTorch and the Transformers library",
      "Experience with distributed training (FSDP, DeepSpeed)",
      "Strong Python engineering fundamentals",
      "Published research or significant open-source contributions preferred"
    ]
  },
  {
    id: 10,
    title: "iOS Developer",
    company: "Spotify",
    companyInitials: "SP",
    companyColor: "#1DB954",
    location: "Stockholm, Sweden",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Mid",
    salaryNum: 150000,
    salary: "$125k – $150k / yr",
    category: "Mobile",
    skills: ["Swift", "SwiftUI", "Xcode", "Core Data", "CI/CD"],
    posted: "2026-03-01",
    description:
      "Spotify's iOS team builds the music experience for over 400 million listeners. As an iOS Developer you'll implement new features with Swift and SwiftUI, collaborate with designers and backend engineers, and help define best practices for the mobile platform.",
    responsibilities: [
      "Implement new product features for Spotify's iOS app using Swift and SwiftUI",
      "Write unit and UI tests to maintain quality across releases",
      "Review code from peers and provide constructive feedback",
      "Investigate and fix performance bottlenecks and crash reports",
      "Work with the design team to implement smooth, platform-native animations"
    ],
    requirements: [
      "3+ years of iOS development experience",
      "Proficiency in Swift and SwiftUI",
      "Experience with Xcode Instruments for performance profiling",
      "Understanding of iOS memory management and networking",
      "Experience shipping apps to the App Store"
    ]
  },
  {
    id: 11,
    title: "Security Engineer",
    company: "Cloudflare",
    companyInitials: "CF",
    companyColor: "#F38020",
    location: "Austin, TX",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Senior",
    salaryNum: 190000,
    salary: "$165k – $190k / yr",
    category: "Security",
    skills: ["Penetration Testing", "Rust", "Cryptography", "Linux", "Threat Modeling"],
    posted: "2026-02-28",
    description:
      "Cloudflare's security team protects the infrastructure that underpins a significant portion of global internet traffic. As a Security Engineer you'll conduct threat modeling, red team exercises, and build security tooling to keep Cloudflare and its customers safe.",
    responsibilities: [
      "Lead threat modeling sessions for new product features and infrastructure changes",
      "Conduct penetration tests and red team exercises against internal systems",
      "Build automated security scanning and SAST/DAST tooling",
      "Respond to and lead investigation of security incidents",
      "Engage with external security researchers through the bug bounty program"
    ],
    requirements: [
      "5+ years of security engineering or offensive security experience",
      "Strong understanding of cryptography and PKI",
      "Experience with penetration testing tools (Burp Suite, Metasploit, custom tooling)",
      "Proficiency in Python or Rust for building security tooling",
      "Deep knowledge of Linux internals and networking fundamentals"
    ]
  },
  {
    id: 12,
    title: "Content Marketing Manager",
    company: "HubSpot",
    companyInitials: "HS",
    companyColor: "#FF7A59",
    location: "Boston, MA",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Mid",
    salaryNum: 110000,
    salary: "$90k – $110k / yr",
    category: "Marketing",
    skills: ["SEO", "Content Strategy", "Analytics", "HubSpot CMS", "Copywriting"],
    posted: "2026-02-27",
    description:
      "HubSpot is hiring a Content Marketing Manager to grow organic traffic and brand awareness. You'll develop a content strategy, produce high-quality blog posts and resources, and collaborate with designers and SEO specialists to drive measurable results.",
    responsibilities: [
      "Develop and execute a content calendar aligned with product and marketing goals",
      "Write and edit long-form blog posts, guides, and case studies",
      "Conduct keyword research and implement on-page SEO best practices",
      "Analyze content performance and report on organic traffic KPIs",
      "Collaborate with demand generation team on content-driven campaigns"
    ],
    requirements: [
      "3+ years of content marketing at a B2B SaaS company",
      "Strong writing and editing skills with demonstrated portfolio",
      "Experience with SEO tools (Ahrefs, SEMrush, Google Search Console)",
      "Comfort with analytics dashboards (Google Analytics, HubSpot)",
      "Ability to translate technical concepts into engaging content"
    ]
  },
  {
    id: 13,
    title: "Android Developer",
    company: "Duolingo",
    companyInitials: "DL",
    companyColor: "#58CC02",
    location: "Pittsburgh, PA",
    type: "Full-time",
    workMode: "On-site",
    experience: "Mid",
    salaryNum: 145000,
    salary: "$120k – $145k / yr",
    category: "Mobile",
    skills: ["Kotlin", "Jetpack Compose", "Android SDK", "Coroutines", "Room"],
    posted: "2026-02-26",
    description:
      "Duolingo's Android team builds the world's most popular language learning app for over 500 million learners. You'll implement engaging lesson experiences with Jetpack Compose, optimize app performance, and ship features that make learning fun.",
    responsibilities: [
      "Build lesson and gamification features using Kotlin and Jetpack Compose",
      "Maintain and improve app performance and startup time",
      "Write unit and instrumented tests to ensure quality",
      "Collaborate with designers on motion and animation details",
      "Participate in technical design discussions and code reviews"
    ],
    requirements: [
      "3+ years of Android development experience",
      "Strong Kotlin skills, including coroutines and flows",
      "Experience with Jetpack Compose and modern Android architecture components",
      "Understanding of Android performance profiling (Android Studio Profiler)",
      "Experience publishing apps to Google Play"
    ]
  },
  {
    id: 14,
    title: "QA Engineer",
    company: "Atlassian",
    companyInitials: "AT",
    companyColor: "#0052CC",
    location: "Sydney, Australia",
    type: "Contract",
    workMode: "Remote",
    experience: "Mid",
    salaryNum: 125000,
    salary: "$100k – $125k / yr",
    category: "Engineering",
    skills: ["Selenium", "Cypress", "Python", "JIRA", "API Testing"],
    posted: "2026-02-25",
    description:
      "Atlassian's QA team ensures the quality of Jira, Confluence, and Trello used by millions of teams daily. As a QA Engineer you'll design test plans, build automation frameworks, and champion quality across the engineering organisation.",
    responsibilities: [
      "Design and execute comprehensive test plans for new features and releases",
      "Build and maintain automated test suites using Cypress and Selenium",
      "Perform API testing and contract testing for backend services",
      "Collaborate with developers to identify root causes and verify fixes",
      "Report and track defects in JIRA with clear reproduction steps"
    ],
    requirements: [
      "3+ years of QA or test automation experience",
      "Proficiency with Cypress or Selenium WebDriver",
      "Experience with API testing tools (Postman, REST Assured)",
      "Strong understanding of agile testing methodologies",
      "Excellent attention to detail and analytical thinking"
    ]
  },
  {
    id: 15,
    title: "Technical Writer",
    company: "MongoDB",
    companyInitials: "MG",
    companyColor: "#00ED64",
    location: "Remote",
    type: "Part-time",
    workMode: "Remote",
    experience: "Junior",
    salaryNum: 60000,
    salary: "$50k – $60k / yr",
    category: "Design",
    skills: ["Technical Writing", "Markdown", "Git", "API Docs", "Docs-as-Code"],
    posted: "2026-02-24",
    description:
      "MongoDB is seeking a Technical Writer to produce clear, developer-friendly documentation for MongoDB Atlas and related tools. You'll work with engineers and product managers to document APIs, tutorials, and conceptual guides.",
    responsibilities: [
      "Write and maintain API reference documentation, tutorials, and how-to guides",
      "Interview engineers and PMs to gather technical information",
      "Implement the docs-as-code workflow using Markdown and Git",
      "Review community contributions and maintain documentation standards",
      "Identify and fix gaps or inaccuracies in existing documentation"
    ],
    requirements: [
      "1–2 years of technical writing experience (developer docs preferred)",
      "Comfort reading and understanding code samples in Python, JavaScript, or similar",
      "Strong English writing skills and attention to grammatical detail",
      "Familiarity with Git and pull request workflows",
      "Experience with documentation tools (Sphinx, MkDocs, Docusaurus)"
    ]
  },
  {
    id: 16,
    title: "Cloud Solutions Architect",
    company: "AWS",
    companyInitials: "AW",
    companyColor: "#FF9900",
    location: "Chicago, IL",
    type: "Full-time",
    workMode: "Hybrid",
    experience: "Senior",
    salaryNum: 220000,
    salary: "$190k – $220k / yr",
    category: "Engineering",
    skills: ["AWS", "Solution Architecture", "CloudFormation", "Python", "Networking"],
    posted: "2026-02-23",
    description:
      "AWS is hiring a Cloud Solutions Architect to help enterprise customers design and implement scalable cloud architectures on AWS. You'll serve as a trusted technical advisor, leading solution design workshops and proof-of-concept engagements.",
    responsibilities: [
      "Lead technical discovery and architecture design workshops with enterprise customers",
      "Create reference architectures, patterns, and best practice documentation",
      "Develop proof-of-concept solutions to validate designs",
      "Collaborate with AWS sales teams to develop technical go-to-market strategy",
      "Deliver technical presentations at conferences and AWS events"
    ],
    requirements: [
      "8+ years of overall IT and solution architecture experience",
      "AWS Solutions Architect Professional certification preferred",
      "Deep expertise across core AWS services (EC2, VPC, RDS, S3, Lambda)",
      "Strong interpersonal and executive communication skills",
      "Experience with infrastructure-as-code (CloudFormation or CDK)"
    ]
  },
  {
    id: 17,
    title: "Frontend Engineer Intern",
    company: "Shopify",
    companyInitials: "SH",
    companyColor: "#96BF48",
    location: "Ottawa, Canada",
    type: "Internship",
    workMode: "Hybrid",
    experience: "Junior",
    salaryNum: 40000,
    salary: "$35 – $45 / hr",
    category: "Engineering",
    skills: ["React", "JavaScript", "GraphQL", "Ruby on Rails", "Git"],
    posted: "2026-02-22",
    description:
      "Shopify is looking for a Frontend Engineer Intern to join our Commerce Platform team for a 4-month term. You'll work on real production features powering over 1 million merchants, supported by a dedicated mentor.",
    responsibilities: [
      "Implement UI features for Shopify's merchant-facing admin using React",
      "Write automated tests for new and existing components",
      "Participate actively in sprint planning, daily standups, and retrospectives",
      "Present your work at end-of-term demo days",
      "Contribute to team documentation and onboarding materials"
    ],
    requirements: [
      "Enrolled in a Computer Science or related degree program",
      "Experience with React and JavaScript fundamentals",
      "Familiarity with Git and pull request workflows",
      "Strong desire to learn and grow in a fast-paced environment",
      "Available to work full-time for a minimum of 4 months"
    ]
  },
  {
    id: 18,
    title: "Product Designer",
    company: "Canva",
    companyInitials: "CA",
    companyColor: "#7D2AE8",
    location: "Sydney, Australia",
    type: "Full-time",
    workMode: "On-site",
    experience: "Mid",
    salaryNum: 135000,
    salary: "$115k – $135k / yr",
    category: "Design",
    skills: ["Figma", "User Research", "Motion Design", "Design Systems", "Prototyping"],
    posted: "2026-02-21",
    description:
      "Canva is redefining how the world designs. As a Product Designer you'll own the design of key product surfaces used by 150+ million people, from initial research sketches to polished, production-ready Figma specs.",
    responsibilities: [
      "Design end-to-end product experiences across web, iOS, and Android",
      "Run generative and evaluative research studies with real users",
      "Create motion design specs and micro-interaction prototypes",
      "Evolve and contribute to Canva's component library and design system",
      "Present design decisions to stakeholders and incorporate feedback"
    ],
    requirements: [
      "3+ years of product design experience",
      "Strong portfolio showing shipped mobile and web products",
      "Proficiency in Figma and motion design tools (Principle, ProtoPie)",
      "Experience working closely with engineers in agile teams",
      "Passion for design that is both beautiful and accessible"
    ]
  }
];
