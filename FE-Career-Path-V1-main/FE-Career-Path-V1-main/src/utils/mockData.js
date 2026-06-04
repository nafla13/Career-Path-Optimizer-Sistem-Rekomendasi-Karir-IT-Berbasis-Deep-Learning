import { Brain, Cloud, Shield, Database, Code2, Globe, Cpu, BarChart3, Layers, Settings, FileText, Smartphone, Network, Users, PenTool, TestTube, Server, Workflow, Blocks, Binary, GitBranch, LineChart, Microscope, Search, Monitor, Wrench } from 'lucide-react'

export const ALL_CAREERS = [
  { name:"AI Engineer",              icon: Brain },
  { name:"Backend Developer",        icon: Server },
  { name:"Blockchain",               icon: Blocks },
  { name:"Blockchain Developer",     icon: Binary },
  { name:"Business Analyst",         icon: LineChart },
  { name:"Cloud Engineer",           icon: Cloud },
  { name:"Cybersecurity Analyst",    icon: Shield },
  { name:"Data Science",             icon: BarChart3 },
  { name:"Database",                 icon: Database },
  { name:"Database Administrator",   icon: Database },
  { name:"DevOps",                   icon: Workflow },
  { name:"Digital Media",            icon: Monitor },
  { name:"Dotnet Developer",         icon: Code2 },
  { name:"Engineering Manager",      icon: Users },
  { name:"ETL Developer",            icon: GitBranch },
  { name:"Frontend Developer",       icon: Globe },
  { name:"Full Stack Developer",     icon: Layers },
  { name:"Java Developer",           icon: Code2 },
  { name:"Machine Learning Engineer",icon: Cpu },
  { name:"Mobile Developer",         icon: Smartphone },
  { name:"Network Security Engineer",icon: Network },
  { name:"Principal Engineer",       icon: Settings },
  { name:"Product Manager",          icon: Microscope },
  { name:"Python Developer",         icon: Code2 },
  { name:"QA Engineer",              icon: TestTube },
  { name:"React Developer",          icon: Globe },
  { name:"SAP Developer",            icon: Wrench },
  { name:"Site Reliability Engineer",icon: Server },
  { name:"Software Developer",       icon: Code2 },
  { name:"SQL Developer",            icon: Database },
  { name:"System Administrator",     icon: Settings },
  { name:"Technical Lead",           icon: Users },
  { name:"Technical Writer",         icon: FileText },
  { name:"Testing",                  icon: Search },
  { name:"UI/UX Designer",           icon: PenTool },
  { name:"Web Designing",            icon: Globe },
]

export const CAREER_DETAILS = {
  "AI Engineer":               { skills:['Python','TensorFlow','PyTorch','NLP','MLOps'],            desc:'Designs and deploys AI/ML systems at scale.', salaryID:'Rp 15–30 Jt/bln', avgSalary:'$120k–$180k' },
  "Backend Developer":         { skills:['Node.js','Python','REST APIs','SQL','Microservices'],      desc:'Builds server-side logic and APIs.',           salaryID:'Rp 10–22 Jt/bln', avgSalary:'$90k–$140k'  },
  "Blockchain":                { skills:['Solidity','Web3','Ethereum','Smart Contracts','DeFi'],     desc:'Develops decentralized applications.',         salaryID:'Rp 12–28 Jt/bln', avgSalary:'$110k–$170k' },
  "Blockchain Developer":      { skills:['Rust','Solidity','Hyperledger','Cryptography'],            desc:'Engineers blockchain protocols and dApps.',     salaryID:'Rp 13–30 Jt/bln', avgSalary:'$115k–$175k' },
  "Business Analyst":          { skills:['SQL','Tableau','JIRA','Requirements Analysis','UML'],      desc:'Bridges business needs with technical delivery.',salaryID:'Rp 8–18 Jt/bln', avgSalary:'$75k–$115k'  },
  "Cloud Engineer":            { skills:['AWS','Azure','GCP','Terraform','Kubernetes'],              desc:'Builds scalable cloud infrastructure.',         salaryID:'Rp 12–25 Jt/bln', avgSalary:'$100k–$155k' },
  "Cybersecurity Analyst":     { skills:['SIEM','Penetration Testing','OWASP','Firewalls'],         desc:'Protects systems from threats and breaches.',   salaryID:'Rp 10–22 Jt/bln', avgSalary:'$85k–$130k'  },
  "Data Science":              { skills:['Python','Pandas','Scikit-learn','Statistics','Spark'],     desc:'Extracts insights from large datasets.',        salaryID:'Rp 10–24 Jt/bln', avgSalary:'$95k–$150k'  },
  "Database":                  { skills:['SQL','PostgreSQL','MongoDB','Redis','Query Optimization'], desc:'Manages and optimizes database systems.',       salaryID:'Rp 8–18 Jt/bln', avgSalary:'$80k–$125k'  },
  "Database Administrator":    { skills:['Oracle','MySQL','Backup/Recovery','Performance Tuning'],   desc:'Maintains database health and performance.',    salaryID:'Rp 9–20 Jt/bln', avgSalary:'$85k–$130k'  },
  "DevOps":                    { skills:['Docker','Kubernetes','CI/CD','Ansible','Prometheus'],      desc:'Automates deployment and infrastructure.',      salaryID:'Rp 12–25 Jt/bln', avgSalary:'$100k–$155k' },
  "Digital Media":             { skills:['Adobe Suite','Motion Graphics','Content Strategy','SEO'],  desc:'Creates digital content and media assets.',     salaryID:'Rp 5–12 Jt/bln', avgSalary:'$55k–$90k'   },
  "Dotnet Developer":          { skills:['C#','.NET','ASP.NET','Azure','Entity Framework'],          desc:'Builds enterprise apps with Microsoft stack.',  salaryID:'Rp 9–20 Jt/bln', avgSalary:'$85k–$130k'  },
  "Engineering Manager":       { skills:['Agile','OKRs','Technical Leadership','Roadmap Planning'],  desc:'Leads engineering teams toward product goals.',  salaryID:'Rp 20–45 Jt/bln', avgSalary:'$130k–$200k' },
  "ETL Developer":             { skills:['SQL','SSIS','Talend','Python','Data Warehousing'],         desc:'Builds data pipelines and transformations.',    salaryID:'Rp 8–18 Jt/bln', avgSalary:'$80k–$120k'  },
  "Frontend Developer":        { skills:['React','TypeScript','CSS','Figma','Performance'],          desc:'Builds responsive and accessible UIs.',         salaryID:'Rp 8–20 Jt/bln', avgSalary:'$85k–$135k'  },
  "Full Stack Developer":      { skills:['React','Node.js','PostgreSQL','AWS','Docker'],             desc:'Delivers complete end-to-end solutions.',       salaryID:'Rp 10–25 Jt/bln', avgSalary:'$95k–$150k'  },
  "Java Developer":            { skills:['Java','Spring Boot','Maven','JUnit','Microservices'],      desc:'Develops robust enterprise Java systems.',      salaryID:'Rp 9–22 Jt/bln', avgSalary:'$90k–$140k'  },
  "Machine Learning Engineer": { skills:['Python','Keras','Feature Eng.','MLflow','Kubeflow'],      desc:'Trains and deploys ML models in production.',   salaryID:'Rp 15–32 Jt/bln', avgSalary:'$115k–$175k' },
  "Mobile Developer":          { skills:['React Native','Swift','Kotlin','Flutter','App Store'],     desc:'Creates cross-platform mobile applications.',   salaryID:'Rp 10–22 Jt/bln', avgSalary:'$90k–$145k'  },
  "Network Security Engineer": { skills:['Firewall','VPN','CCNA','IDS/IPS','Zero Trust'],           desc:'Secures network infrastructure from threats.',  salaryID:'Rp 10–22 Jt/bln', avgSalary:'$90k–$140k'  },
  "Principal Engineer":        { skills:['System Design','Architecture','Mentoring','Tech Strategy'],desc:'Sets technical direction at org level.',        salaryID:'Rp 25–50 Jt/bln', avgSalary:'$150k–$220k' },
  "Product Manager":           { skills:['Roadmapping','User Research','Agile','Data Analysis'],     desc:'Guides product vision, strategy, and delivery.',salaryID:'Rp 12–28 Jt/bln', avgSalary:'$100k–$160k' },
  "Python Developer":          { skills:['Python','Django','FastAPI','Celery','Redis'],              desc:'Builds Python-powered backends and scripts.',   salaryID:'Rp 9–20 Jt/bln', avgSalary:'$85k–$135k'  },
  "QA Engineer":               { skills:['Selenium','Jest','Cypress','Test Plans','Bug Tracking'],   desc:'Ensures software quality through testing.',     salaryID:'Rp 6–15 Jt/bln', avgSalary:'$70k–$110k'  },
  "React Developer":           { skills:['React','Redux','Next.js','GraphQL','Storybook'],           desc:'Specialises in React ecosystem applications.',  salaryID:'Rp 9–22 Jt/bln', avgSalary:'$90k–$145k'  },
  "SAP Developer":             { skills:['ABAP','SAP HANA','Fiori','MM/SD Modules','BTP'],          desc:'Implements and customises SAP ERP solutions.',  salaryID:'Rp 12–25 Jt/bln', avgSalary:'$100k–$155k' },
  "Site Reliability Engineer": { skills:['SRE','Observability','On-Call','Chaos Eng.','SLOs'],      desc:'Keeps production systems reliable at scale.',   salaryID:'Rp 15–30 Jt/bln', avgSalary:'$115k–$175k' },
  "Software Developer":        { skills:['OOP','Design Patterns','Git','Testing','Code Review'],     desc:'Designs and builds general software systems.',  salaryID:'Rp 8–18 Jt/bln', avgSalary:'$80k–$130k'  },
  "SQL Developer":             { skills:['T-SQL','Stored Procs','SSRS','Query Optimisation'],        desc:'Writes complex queries and database logic.',    salaryID:'Rp 7–16 Jt/bln', avgSalary:'$75k–$120k'  },
  "System Administrator":      { skills:['Linux','Windows Server','Active Directory','Bash'],        desc:'Manages OS-level infrastructure and servers.',  salaryID:'Rp 6–14 Jt/bln', avgSalary:'$70k–$110k'  },
  "Technical Lead":            { skills:['Code Review','Architecture','Mentoring','Agile'],          desc:'Leads development team technically.',           salaryID:'Rp 18–38 Jt/bln', avgSalary:'$120k–$180k' },
  "Technical Writer":          { skills:['Docs-as-Code','API Docs','Markdown','Confluence'],         desc:'Creates clear technical documentation.',        salaryID:'Rp 5–12 Jt/bln', avgSalary:'$65k–$100k'  },
  "Testing":                   { skills:['Manual Testing','JIRA','Test Cases','Regression'],        desc:'Validates software functionality and quality.',  salaryID:'Rp 5–12 Jt/bln', avgSalary:'$60k–$95k'   },
  "UI/UX Designer":            { skills:['Figma','User Research','Prototyping','Accessibility'],     desc:'Designs intuitive user experiences.',           salaryID:'Rp 7–18 Jt/bln', avgSalary:'$75k–$125k'  },
  "Web Designing":             { skills:['HTML','CSS','Adobe XD','Responsive Design','Animations'], desc:'Creates visually compelling web interfaces.',   salaryID:'Rp 5–12 Jt/bln', avgSalary:'$60k–$100k'  },
}

export const careerMatchScores = [
  { id:1, title:'Full Stack Developer',       medal:'🥇', score:94, skills:['React','Node.js','PostgreSQL'],   isBest: true  },
  { id:2, title:'Frontend Developer',          medal:'🥈', score:82, skills:['React','TypeScript','Tailwind'],  isBest: false },
  { id:3, title:'Backend Developer',           medal:'🥉', score:71, skills:['Node.js','Express','SQL'],        isBest: false },
  { id:4, title:'Software Developer',          medal:null, score:63, skills:['Python','Java','REST APIs'],      isBest: false },
]

export const classificationBreakdown = [
  { label:'Full Stack Developer',  score:94 },
  { label:'Frontend Developer',    score:82 },
  { label:'Backend Developer',     score:71 },
  { label:'Machine Learning Eng',  score:58 },
  { label:'DevOps Engineer',       score:45 },
  { label:'Data Science',          score:38 },
]

export const CAREER_RECOMMENDATIONS = {
  "ai engineer": [
    { icon: '🧠', title: 'Deep Learning Specialization (Coursera)', desc: 'Master deep learning, neural networks, and computer vision.', url: 'https://www.coursera.org/specializations/deep-learning' },
    { icon: '🏆', title: 'TensorFlow Developer Certificate', desc: 'Get official certification to showcase your TensorFlow expertise.', url: 'https://www.tensorflow.org/certificate' }
  ],
  "machine learning engineer": [
    { icon: '🧠', title: 'Deep Learning Specialization (Coursera)', desc: 'Master deep learning, neural networks, and computer vision.', url: 'https://www.coursera.org/specializations/deep-learning' },
    { icon: '🏆', title: 'TensorFlow Developer Certificate', desc: 'Get official certification to showcase your TensorFlow expertise.', url: 'https://www.tensorflow.org/certificate' }
  ],
  "backend developer": [
    { icon: '⚙️', title: 'Meta Backend Developer Certificate', desc: 'Learn backend frameworks, APIs, databases, and servers.', url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer' },
    { icon: '📐', title: 'System Design Primer Course', desc: 'Learn how to design large-scale distributed systems.', url: 'https://github.com/donnemartin/system-design-primer' }
  ],
  "python developer": [
    { icon: '🐍', title: 'Google IT Automation with Python', desc: 'Learn Python programming, Git, and automation scripting.', url: 'https://www.coursera.org/professional-certificates/google-it-automation' },
    { icon: '⚙️', title: 'Django & FastAPI Development (Coursera)', desc: 'Build scalable web APIs with Django and FastAPI.', url: 'https://www.coursera.org/specializations/django' }
  ],
  "java developer": [
    { icon: '☕', title: 'Spring Boot & Microservices Course', desc: 'Learn Spring Boot, Spring Cloud, and microservices.', url: 'https://www.coursera.org/learn/spring-framework' },
    { icon: '📐', title: 'System Design Primer Course', desc: 'Learn how to design large-scale distributed systems.', url: 'https://github.com/donnemartin/system-design-primer' }
  ],
  "dotnet developer": [
    { icon: '💻', title: 'C# & .NET Core Development', desc: 'Learn modern C# and enterprise development with .NET.', url: 'https://learn.microsoft.com/en-us/training/paths/csharp-first-steps/' },
    { icon: '☁️', title: 'Microsoft Certified: Azure Developer', desc: 'Design, build, test, and maintain cloud applications on Azure.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/' }
  ],
  "software developer": [
    { icon: '⚙️', title: 'Meta Backend Developer Certificate', desc: 'Learn backend frameworks, APIs, databases, and servers.', url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer' },
    { icon: '📐', title: 'System Design Primer Course', desc: 'Learn how to design large-scale distributed systems.', url: 'https://github.com/donnemartin/system-design-primer' }
  ],
  "frontend developer": [
    { icon: '🎨', title: 'Meta Frontend Developer Certificate', desc: 'Learn React, HTML, CSS, JavaScript, and responsive design.', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer' },
    { icon: '✨', title: 'Figma UI/UX Design Essentials', desc: 'Learn UI/UX design principles, wireframing, and Figma prototyping.', url: 'https://www.coursera.org/specializations/ui-ux-design' }
  ],
  "react developer": [
    { icon: '⚛️', title: 'Advanced React Specialization', desc: 'Master component patterns, state management, and Next.js.', url: 'https://www.coursera.org/learn/react-basics' },
    { icon: '🎨', title: 'Meta Frontend Developer Certificate', desc: 'Learn React, HTML, CSS, JavaScript, and responsive design.', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer' }
  ],
  "web designing": [
    { icon: '🎨', title: 'UI/UX Design Specialization (Coursera)', desc: 'Learn UI/UX principles, Figma, and user research.', url: 'https://www.coursera.org/specializations/ui-ux-design' },
    { icon: '💻', title: 'Responsive Web Design (FreeCodeCamp)', desc: 'Learn modern CSS layouts, flexbox, grid, and accessibility.', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' }
  ],
  "full stack developer": [
    { icon: '🥞', title: 'Full Stack Web Development (Coursera)', desc: 'Learn frontend, backend, database integration, and cloud deploy.', url: 'https://www.coursera.org/specializations/full-stack-react' },
    { icon: '📐', title: 'System Design Primer Course', desc: 'Learn how to design large-scale distributed systems.', url: 'https://github.com/donnemartin/system-design-primer' }
  ],
  "cloud engineer": [
    { icon: '☁️', title: 'AWS Certified Solutions Architect', desc: 'Industry standard certification for AWS cloud architectures.', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
    { icon: '☸️', title: 'Certified Kubernetes Administrator (CKA)', desc: 'Demonstrate your Kubernetes container orchestration skills.', url: 'https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/' }
  ],
  "devops": [
    { icon: '⚙️', title: 'DevOps on AWS Specialization', desc: 'Learn CI/CD, infrastructure as code, and monitoring on AWS.', url: 'https://www.coursera.org/specializations/aws-devops' },
    { icon: '☸️', title: 'Certified Kubernetes Administrator (CKA)', desc: 'Demonstrate your Kubernetes container orchestration skills.', url: 'https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/' }
  ],
  "site reliability engineer": [
    { icon: '☸️', title: 'Certified Kubernetes Administrator (CKA)', desc: 'Demonstrate your Kubernetes container orchestration skills.', url: 'https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/' },
    { icon: '📈', title: 'Site Reliability Engineering (Google)', desc: 'Learn Google’s SRE principles, SLIs/SLOs, and postmortems.', url: 'https://www.coursera.org/learn/google-sre' }
  ],
  "cybersecurity analyst": [
    { icon: '🛡️', title: 'CompTIA Security+ Certification', desc: 'Global certification for foundational cybersecurity skills.', url: 'https://www.comptia.org/certifications/security' },
    { icon: '🕵️', title: 'Certified Ethical Hacker (CEH)', desc: 'Learn penetration testing and vulnerability assessment.', url: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/' }
  ],
  "network security engineer": [
    { icon: '🛡️', title: 'CompTIA Security+ Certification', desc: 'Global certification for foundational cybersecurity skills.', url: 'https://www.comptia.org/certifications/security' },
    { icon: '🔌', title: 'Cisco CCNA Certification', desc: 'Validate your networking fundamentals and IP connectivity.', url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html' }
  ],
  "data science": [
    { icon: '📊', title: 'Google Data Analytics Professional Certificate', desc: 'Learn data visualization, cleaning, and SQL analysis.', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' },
    { icon: '🔬', title: 'IBM Data Science Professional Certificate', desc: 'Master Python, SQL, data analysis, and machine learning.', url: 'https://www.coursera.org/professional-certificates/ibm-data-science' }
  ],
  "database": [
    { icon: '💾', title: 'Google Database Engineer Certificate', desc: 'Learn SQL, database design, normalization, and optimization.', url: 'https://www.coursera.org/professional-certificates/meta-database-engineer' },
    { icon: '📊', title: 'Google Data Analytics Professional Certificate', desc: 'Learn data visualization, cleaning, and SQL analysis.', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' }
  ],
  "database administrator": [
    { icon: '💾', title: 'Oracle Database Administration Certification', desc: 'Validate database installation, security, and management skills.', url: 'https://education.oracle.com/oracle-database-administration-i/pexam_1Z0-082' },
    { icon: '☁️', title: 'AWS Certified Database Specialty', desc: 'Showcase expertise in design and management of AWS databases.', url: 'https://aws.amazon.com/certification/certified-database-specialty/' }
  ],
  "sql developer": [
    { icon: '💾', title: 'Google Database Engineer Certificate', desc: 'Learn SQL, database design, normalization, and optimization.', url: 'https://www.coursera.org/professional-certificates/meta-database-engineer' },
    { icon: '📊', title: 'Advanced SQL for Data Analysis (Coursera)', desc: 'Learn window functions, subqueries, and database analysis.', url: 'https://www.coursera.org/learn/sql-for-data-science' }
  ],
  "etl developer": [
    { icon: '⚙️', title: 'Data Engineering Specialization (IBM)', desc: 'Learn ETL pipelines, databases, Spark, and data integration.', url: 'https://www.coursera.org/specializations/ibm-data-engineer' },
    { icon: '💾', title: 'Google Database Engineer Certificate', desc: 'Learn SQL, database design, normalization, and optimization.', url: 'https://www.coursera.org/professional-certificates/meta-database-engineer' }
  ],
  "product manager": [
    { icon: '🚀', title: 'Google Project Management Certificate', desc: 'Master Agile, Scrum, project planning, and leadership.', url: 'https://www.coursera.org/professional-certificates/google-project-management' },
    { icon: '📈', title: 'Product Management Foundations', desc: 'Learn product strategy, metrics, and user research.', url: 'https://www.coursera.org/specializations/product-management-foundations' }
  ],
  "business analyst": [
    { icon: '📈', title: 'Google Project Management Certificate', desc: 'Master Agile, Scrum, project planning, and leadership.', url: 'https://www.coursera.org/professional-certificates/google-project-management' },
    { icon: '📊', title: 'Business Analysis Foundations (Coursera)', desc: 'Learn requirements elicitation, modeling, and UML design.', url: 'https://www.coursera.org/learn/agile-planning-for-software-products' }
  ],
  "engineering manager": [
    { icon: '🚀', title: 'Google Project Management Certificate', desc: 'Master Agile, Scrum, project planning, and leadership.', url: 'https://www.coursera.org/professional-certificates/google-project-management' },
    { icon: '👥', title: 'Technical Leadership & Mentoring Course', desc: 'Learn how to lead engineering teams toward product goals.', url: 'https://www.coursera.org/learn/strategic-leadership-algorithms' }
  ],
  "technical lead": [
    { icon: '👥', title: 'Technical Leadership & Mentoring Course', desc: 'Learn how to lead engineering teams toward product goals.', url: 'https://www.coursera.org/learn/strategic-leadership-algorithms' },
    { icon: '📐', title: 'System Design Primer Course', desc: 'Learn how to design large-scale distributed systems.', url: 'https://github.com/donnemartin/system-design-primer' }
  ],
  "principal engineer": [
    { icon: '📐', title: 'System Design Primer Course', desc: 'Learn how to design large-scale distributed systems.', url: 'https://github.com/donnemartin/system-design-primer' },
    { icon: '👥', title: 'Technical Leadership & Mentoring Course', desc: 'Learn how to lead engineering teams toward product goals.', url: 'https://www.coursera.org/learn/strategic-leadership-algorithms' }
  ],
  "qa engineer": [
    { icon: '🧪', title: 'ISTQB Certified Tester Foundation Level', desc: 'International standard certification for software testers.', url: 'https://www.istqb.org/' },
    { icon: '🤖', title: 'Automated Software Testing (Coursera)', desc: 'Learn test automation with Selenium, Jest, and Cypress.', url: 'https://www.coursera.org/learn/automated-software-testing' }
  ],
  "testing": [
    { icon: '🧪', title: 'ISTQB Certified Tester Foundation Level', desc: 'International standard certification for software testers.', url: 'https://www.istqb.org/' },
    { icon: '🤖', title: 'Automated Software Testing (Coursera)', desc: 'Learn test automation with Selenium, Jest, and Cypress.', url: 'https://www.coursera.org/learn/automated-software-testing' }
  ],
  "technical writer": [
    { icon: '✍️', title: 'Google Technical Writing Course', desc: 'Free standard curriculum for technical communication.', url: 'https://developers.google.com/tech-writing' },
    { icon: '📝', title: 'Writing Technical Documentation (Coursera)', desc: 'Learn API documentation, Markdown, and docs-as-code.', url: 'https://www.coursera.org/learn/technical-writing' }
  ],
  "ui/ux designer": [
    { icon: '🎨', title: 'Google UX Design Professional Certificate', desc: 'Learn user research, wireframing, Figma, and UX principles.', url: 'https://www.coursera.org/professional-certificates/google-ux-design' },
    { icon: '✨', title: 'Figma UI/UX Design Essentials', desc: 'Learn UI/UX design principles, wireframing, and Figma prototyping.', url: 'https://www.coursera.org/specializations/ui-ux-design' }
  ],
  "blockchain": [
    { icon: '⛓️', title: 'Blockchain Specialization (Coursera)', desc: 'Learn smart contracts, Ethereum, and Solidity programming.', url: 'https://www.coursera.org/specializations/blockchain' },
    { icon: '💻', title: 'Web3 & Solidity Development Course', desc: 'Develop decentralized applications (dApps) and smart contracts.', url: 'https://freecodecamp.org' }
  ],
  "blockchain developer": [
    { icon: '⛓️', title: 'Blockchain Specialization (Coursera)', desc: 'Learn smart contracts, Ethereum, and Solidity programming.', url: 'https://www.coursera.org/specializations/blockchain' },
    { icon: '💻', title: 'Web3 & Solidity Development Course', desc: 'Develop decentralized applications (dApps) and smart contracts.', url: 'https://freecodecamp.org' }
  ]
};

export const DEFAULT_RECOMMENDATIONS = [
  { icon: '☁️', title: 'AWS Certified Solutions Architect', desc: 'Bridges gap to Cloud/DevOps trajectories.', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
  { icon: '🧠', title: 'Advanced ML Specialization', desc: 'Strengthens AI Engineer classification.', url: 'https://www.coursera.org/specializations/deep-learning' }
];

export function getRecommendationsForCareer(careerName) {
  if (!careerName) return DEFAULT_RECOMMENDATIONS;
  const normalized = careerName.toLowerCase().trim();
  return CAREER_RECOMMENDATIONS[normalized] || DEFAULT_RECOMMENDATIONS;
}


export const intelligenceHubMetrics = { avgQualityScore:87.4, estPlacementDays:14, marketAlignment:92 }

export const skillVelocityData = [
  { quarter:'Q1', score:52 },
  { quarter:'Q2', score:61 },
  { quarter:'Q3', score:75 },
  { quarter:'Q4', score:88 },
]

export const competencyRadarData = [
  { subject:'Frontend', A:94, fullMark:100 },
  { subject:'Backend',  A:82, fullMark:100 },
  { subject:'DevOps',   A:45, fullMark:100 },
  { subject:'Cloud',    A:38, fullMark:100 },
  { subject:'AI/ML',    A:58, fullMark:100 },
  { subject:'Database', A:71, fullMark:100 },
]
export const teamMembers = [
  {
    id: 1,
    name: 'Alfanshuri',
    image: '../images/profile alfan.jpeg',
    role: 'Full-Stack Web Developer',
    desc: 'Responsible for designing and developing the core web application, including user interface implementation, API integration, and ensuring smooth end-to-end platform functionality.',
    socials: {
      github: 'https://github.com/nafla13',
      linkedin: 'https://www.linkedin.com/in/alfan-shuri-54ab752b8/',
      dicoding: 'https://www.dicoding.com/users/alfanshuri_xcr6/academies'
    }
  },
  {
    id: 2,
    name: 'Ratu Qurratul Aini',
    image: '../images/profile ratu.jpg',
    role: 'Frontend Developer & User Experience',
    desc: 'Focuses on integrating frontend and backend components, improving user experience, and ensuring the platform delivers a responsive and intuitive workflow.',
    socials: {
      github: 'https://github.com/ratuqurratul33',
      linkedin: 'https://www.linkedin.com/in/ratu-qurratul-aini-885b7a2a6/',
      dicoding: 'https://www.dicoding.com/users/ratuquratul333/academies'
    }
  },
  {
    id: 3,
    name: 'Syifa Akmaliyah',
    image: '../images/profile syifa.png',
    role: 'Data Processing',
    desc: 'Responsible for collecting, cleaning, and transforming resume data into structured features used to support accurate AI career predictions and insights generation.',
    socials: {
      github: 'https://github.com/syifajourney',
      linkedin: 'https://www.linkedin.com/in/syifaakmaliyah01',
      dicoding: 'https://www.dicoding.com/users/syifakmalint01/academies'
    }
  },
  {
    id: 4,
    name: 'Alya Aulia Rahma',
    image: '../images/profile alya.png',
    role: 'Data Scientist',
    desc: 'Focuses on exploratory data analysis, dataset validation, and evaluating model performance to ensure reliable recommendation quality.',
    socials: {
      github: 'https://github.com/mangiferadica',
      linkedin: 'https://www.linkedin.com/in/alya-aulia-rahma/',
      dicoding: 'https://www.dicoding.com/users/alya_aulia_yya/academies'
    }
  },
  {
    id: 5,
    name: 'M. Yusuf Maulana',
    image: '../images/profile yusuf.jpeg',
    role: 'AI Engineer',
    desc: 'Designs, trains, and optimizes the AI models that power resume classification and career recommendation predictions.',
    socials: {
      github: 'https://github.com/mhdyusufmaulana01-wq',
      linkedin: 'https://www.linkedin.com/in/m-yusuf-maulana-879977245/',
      dicoding: 'https://www.dicoding.com/users/copocop/academies'
    }
  },
]


export const systemStatus = { nlpEngine:'Online', latency:'24ms', modelBuild:'v2.0.7' }

export const allResultsForExport = {
  careers: careerMatchScores,
  skillDistribution: classificationBreakdown,
  metrics: intelligenceHubMetrics,
}

// Colour mapping by score
export function scoreColor(score) {
  if (score >= 90) return { text:'score-green',  bar:'bar-green' }
  if (score >= 70) return { text:'score-blue',   bar:'bar-blue'  }
  if (score >= 50) return { text:'score-yellow', bar:'bar-yellow'}
  return                   { text:'score-gray',  bar:'bar-gray'  }
}
