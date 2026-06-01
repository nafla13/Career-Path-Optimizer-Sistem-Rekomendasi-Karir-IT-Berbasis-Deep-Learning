"""
Static career data for 36 IT career paths.
Mirrors frontend mockData.js — used to enrich ML predictions with
skills_matched, skills_gap, descriptions, and salary information.
"""

CAREER_DETAILS = {
    "ai engineer": {
        "skills": ["Python", "TensorFlow", "PyTorch", "NLP", "MLOps"],
        "desc": "Designs and deploys AI/ML systems at scale.",
        "salaryID": "Rp 15–30 Jt/bln",
        "avgSalary": "$120k–$180k",
    },
    "backend developer": {
        "skills": ["Node.js", "Python", "REST APIs", "SQL", "Microservices"],
        "desc": "Builds server-side logic and APIs.",
        "salaryID": "Rp 10–22 Jt/bln",
        "avgSalary": "$90k–$140k",
    },
    "blockchain": {
        "skills": ["Solidity", "Web3", "Ethereum", "Smart Contracts", "DeFi"],
        "desc": "Develops decentralized applications.",
        "salaryID": "Rp 12–28 Jt/bln",
        "avgSalary": "$110k–$170k",
    },
    "blockchain developer": {
        "skills": ["Rust", "Solidity", "Hyperledger", "Cryptography"],
        "desc": "Engineers blockchain protocols and dApps.",
        "salaryID": "Rp 13–30 Jt/bln",
        "avgSalary": "$115k–$175k",
    },
    "business analyst": {
        "skills": ["SQL", "Tableau", "JIRA", "Requirements Analysis", "UML"],
        "desc": "Bridges business needs with technical delivery.",
        "salaryID": "Rp 8–18 Jt/bln",
        "avgSalary": "$75k–$115k",
    },
    "cloud engineer": {
        "skills": ["AWS", "Azure", "GCP", "Terraform", "Kubernetes"],
        "desc": "Builds scalable cloud infrastructure.",
        "salaryID": "Rp 12–25 Jt/bln",
        "avgSalary": "$100k–$155k",
    },
    "cybersecurity analyst": {
        "skills": ["SIEM", "Penetration Testing", "OWASP", "Firewalls"],
        "desc": "Protects systems from threats and breaches.",
        "salaryID": "Rp 10–22 Jt/bln",
        "avgSalary": "$85k–$130k",
    },
    "data science": {
        "skills": ["Python", "Pandas", "Scikit-learn", "Statistics", "Spark"],
        "desc": "Extracts insights from large datasets.",
        "salaryID": "Rp 10–24 Jt/bln",
        "avgSalary": "$95k–$150k",
    },
    "database": {
        "skills": ["SQL", "PostgreSQL", "MongoDB", "Redis", "Query Optimization"],
        "desc": "Manages and optimizes database systems.",
        "salaryID": "Rp 8–18 Jt/bln",
        "avgSalary": "$80k–$125k",
    },
    "database administrator": {
        "skills": ["Oracle", "MySQL", "Backup/Recovery", "Performance Tuning"],
        "desc": "Maintains database health and performance.",
        "salaryID": "Rp 9–20 Jt/bln",
        "avgSalary": "$85k–$130k",
    },
    "devops": {
        "skills": ["Docker", "Kubernetes", "CI/CD", "Ansible", "Prometheus"],
        "desc": "Automates deployment and infrastructure.",
        "salaryID": "Rp 12–25 Jt/bln",
        "avgSalary": "$100k–$155k",
    },
    "digital media": {
        "skills": ["Adobe Suite", "Motion Graphics", "Content Strategy", "SEO"],
        "desc": "Creates digital content and media assets.",
        "salaryID": "Rp 5–12 Jt/bln",
        "avgSalary": "$55k–$90k",
    },
    "dotnet developer": {
        "skills": ["C#", ".NET", "ASP.NET", "Azure", "Entity Framework"],
        "desc": "Builds enterprise apps with Microsoft stack.",
        "salaryID": "Rp 9–20 Jt/bln",
        "avgSalary": "$85k–$130k",
    },
    "engineering manager": {
        "skills": ["Agile", "OKRs", "Technical Leadership", "Roadmap Planning"],
        "desc": "Leads engineering teams toward product goals.",
        "salaryID": "Rp 20–45 Jt/bln",
        "avgSalary": "$130k–$200k",
    },
    "etl developer": {
        "skills": ["SQL", "SSIS", "Talend", "Python", "Data Warehousing"],
        "desc": "Builds data pipelines and transformations.",
        "salaryID": "Rp 8–18 Jt/bln",
        "avgSalary": "$80k–$120k",
    },
    "frontend developer": {
        "skills": ["React", "TypeScript", "CSS", "Figma", "Performance"],
        "desc": "Builds responsive and accessible UIs.",
        "salaryID": "Rp 8–20 Jt/bln",
        "avgSalary": "$85k–$135k",
    },
    "full stack developer": {
        "skills": ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
        "desc": "Delivers complete end-to-end solutions.",
        "salaryID": "Rp 10–25 Jt/bln",
        "avgSalary": "$95k–$150k",
    },
    "java developer": {
        "skills": ["Java", "Spring Boot", "Maven", "JUnit", "Microservices"],
        "desc": "Develops robust enterprise Java systems.",
        "salaryID": "Rp 9–22 Jt/bln",
        "avgSalary": "$90k–$140k",
    },
    "machine learning engineer": {
        "skills": ["Python", "Keras", "Feature Eng.", "MLflow", "Kubeflow"],
        "desc": "Trains and deploys ML models in production.",
        "salaryID": "Rp 15–32 Jt/bln",
        "avgSalary": "$115k–$175k",
    },
    "mobile developer": {
        "skills": ["React Native", "Swift", "Kotlin", "Flutter", "App Store"],
        "desc": "Creates cross-platform mobile applications.",
        "salaryID": "Rp 10–22 Jt/bln",
        "avgSalary": "$90k–$145k",
    },
    "network security engineer": {
        "skills": ["Firewall", "VPN", "CCNA", "IDS/IPS", "Zero Trust"],
        "desc": "Secures network infrastructure from threats.",
        "salaryID": "Rp 10–22 Jt/bln",
        "avgSalary": "$90k–$140k",
    },
    "principal engineer": {
        "skills": ["System Design", "Architecture", "Mentoring", "Tech Strategy"],
        "desc": "Sets technical direction at org level.",
        "salaryID": "Rp 25–50 Jt/bln",
        "avgSalary": "$150k–$220k",
    },
    "product manager": {
        "skills": ["Roadmapping", "User Research", "Agile", "Data Analysis"],
        "desc": "Guides product vision, strategy, and delivery.",
        "salaryID": "Rp 12–28 Jt/bln",
        "avgSalary": "$100k–$160k",
    },
    "python developer": {
        "skills": ["Python", "Django", "FastAPI", "Celery", "Redis"],
        "desc": "Builds Python-powered backends and scripts.",
        "salaryID": "Rp 9–20 Jt/bln",
        "avgSalary": "$85k–$135k",
    },
    "qa engineer": {
        "skills": ["Selenium", "Jest", "Cypress", "Test Plans", "Bug Tracking"],
        "desc": "Ensures software quality through testing.",
        "salaryID": "Rp 6–15 Jt/bln",
        "avgSalary": "$70k–$110k",
    },
    "react developer": {
        "skills": ["React", "Redux", "Next.js", "GraphQL", "Storybook"],
        "desc": "Specialises in React ecosystem applications.",
        "salaryID": "Rp 9–22 Jt/bln",
        "avgSalary": "$90k–$145k",
    },
    "sap developer": {
        "skills": ["ABAP", "SAP HANA", "Fiori", "MM/SD Modules", "BTP"],
        "desc": "Implements and customises SAP ERP solutions.",
        "salaryID": "Rp 12–25 Jt/bln",
        "avgSalary": "$100k–$155k",
    },
    "site reliability engineer": {
        "skills": ["SRE", "Observability", "On-Call", "Chaos Eng.", "SLOs"],
        "desc": "Keeps production systems reliable at scale.",
        "salaryID": "Rp 15–30 Jt/bln",
        "avgSalary": "$115k–$175k",
    },
    "software developer": {
        "skills": ["OOP", "Design Patterns", "Git", "Testing", "Code Review"],
        "desc": "Designs and builds general software systems.",
        "salaryID": "Rp 8–18 Jt/bln",
        "avgSalary": "$80k–$130k",
    },
    "sql developer": {
        "skills": ["T-SQL", "Stored Procs", "SSRS", "Query Optimisation"],
        "desc": "Writes complex queries and database logic.",
        "salaryID": "Rp 7–16 Jt/bln",
        "avgSalary": "$75k–$120k",
    },
    "system administrator": {
        "skills": ["Linux", "Windows Server", "Active Directory", "Bash"],
        "desc": "Manages OS-level infrastructure and servers.",
        "salaryID": "Rp 6–14 Jt/bln",
        "avgSalary": "$70k–$110k",
    },
    "technical lead": {
        "skills": ["Code Review", "Architecture", "Mentoring", "Agile"],
        "desc": "Leads development team technically.",
        "salaryID": "Rp 18–38 Jt/bln",
        "avgSalary": "$120k–$180k",
    },
    "technical writer": {
        "skills": ["Docs-as-Code", "API Docs", "Markdown", "Confluence"],
        "desc": "Creates clear technical documentation.",
        "salaryID": "Rp 5–12 Jt/bln",
        "avgSalary": "$65k–$100k",
    },
    "testing": {
        "skills": ["Manual Testing", "JIRA", "Test Cases", "Regression"],
        "desc": "Validates software functionality and quality.",
        "salaryID": "Rp 5–12 Jt/bln",
        "avgSalary": "$60k–$95k",
    },
    "ui/ux designer": {
        "skills": ["Figma", "User Research", "Prototyping", "Accessibility"],
        "desc": "Designs intuitive user experiences.",
        "salaryID": "Rp 7–18 Jt/bln",
        "avgSalary": "$75k–$125k",
    },
    "web designing": {
        "skills": ["HTML", "CSS", "Adobe XD", "Responsive Design", "Animations"],
        "desc": "Creates visually compelling web interfaces.",
        "salaryID": "Rp 5–12 Jt/bln",
        "avgSalary": "$60k–$100k",
    },
}

# Flat list of all skill keywords (lowercased) for quick matching
ALL_SKILLS_FLAT: set[str] = set()
for career_info in CAREER_DETAILS.values():
    for skill in career_info["skills"]:
        ALL_SKILLS_FLAT.add(skill.lower())


def match_skills(resume_text: str, career_name: str) -> tuple[list[str], list[str]]:
    """
    Given resume text and a career name, return (skills_matched, skills_gap).
    skills_matched: skills from the career that appear in the resume.
    skills_gap:     skills from the career NOT found in the resume.
    """
    career = CAREER_DETAILS.get(career_name.lower(), {})
    career_skills = career.get("skills", [])
    text_lower = resume_text.lower()

    matched = []
    gap = []
    for skill in career_skills:
        # Check if the skill keyword appears in the resume text
        if skill.lower() in text_lower:
            matched.append(skill)
        else:
            gap.append(skill)

    return matched, gap
