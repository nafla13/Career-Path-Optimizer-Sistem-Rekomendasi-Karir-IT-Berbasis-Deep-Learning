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

export const recommendedOptimizations = [
  { icon:'☁️', title:'AWS Certified Solutions Architect', desc:'Bridges gap to Cloud/DevOps trajectories.' },
  { icon:'🧠', title:'Advanced ML Specialization',       desc:'Strengthens AI Engineer classification.' },
]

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
