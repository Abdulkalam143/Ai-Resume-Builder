// ─── Mock AI Engine ────────────────────────────────────────────────────────────
// All logic is client-side. No API calls.

const OBJECTIVES = {
  'Frontend Developer': (skills, name) =>
    `Passionate and results-driven Frontend Developer${name ? ` (${name})` : ''} with hands-on expertise in ${skills.slice(0, 3).join(', ')}. Dedicated to crafting pixel-perfect, accessible, and performant web experiences that delight users. Seeking opportunities to contribute to innovative products and grow within a collaborative engineering team.`,
  'Backend Developer': (skills, name) =>
    `Detail-oriented Backend Developer with solid experience in ${skills.slice(0, 3).join(', ')}. Skilled in designing scalable APIs, optimizing database performance, and building robust server-side architectures. Eager to leverage technical expertise to solve complex problems and drive business value.`,
  'Full Stack Developer': (skills, name) =>
    `Dynamic Full Stack Developer proficient in ${skills.slice(0, 4).join(', ')}. Experienced in delivering end-to-end web solutions from concept to deployment. Passionate about clean code, agile practices, and continuous learning to stay ahead in the ever-evolving tech landscape.`,
  'Data Scientist': (skills, name) =>
    `Analytically minded Data Scientist with expertise in ${skills.slice(0, 3).join(', ')}. Proven track record of transforming raw data into actionable insights using advanced statistical models and ML algorithms. Committed to driving data-informed decision-making across cross-functional teams.`,
  'Machine Learning Engineer': (skills, name) =>
    `Innovative Machine Learning Engineer skilled in ${skills.slice(0, 3).join(', ')}. Passionate about building and deploying production-grade ML models that solve real-world problems. Strong foundation in mathematics and software engineering principles.`,
  'DevOps Engineer': (skills, name) =>
    `Results-focused DevOps Engineer with expertise in ${skills.slice(0, 3).join(', ')}. Experienced in automating CI/CD pipelines, managing cloud infrastructure, and fostering a culture of collaboration between development and operations teams.`,
  'UI/UX Designer': (skills, name) =>
    `Creative UI/UX Designer with a human-centered design philosophy and proficiency in ${skills.slice(0, 3).join(', ')}. Skilled at conducting user research, creating wireframes and prototypes, and delivering intuitive digital experiences that balance aesthetics with functionality.`,
  'Mobile Developer': (skills, name) =>
    `Skilled Mobile Developer with experience in ${skills.slice(0, 3).join(', ')}. Passionate about building smooth, high-performance native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android platforms.`,
  'Cloud Engineer': (skills, name) =>
    `Certified Cloud Engineer with deep expertise in ${skills.slice(0, 3).join(', ')}. Adept at architecting scalable, secure, and cost-efficient cloud infrastructure solutions. Committed to infrastructure-as-code and DevSecOps best practices.`,
  'Cybersecurity Analyst': (skills, name) =>
    `Vigilant Cybersecurity Analyst with proficiency in ${skills.slice(0, 3).join(', ')}. Experienced in threat intelligence, vulnerability assessments, and incident response. Dedicated to protecting organizational assets and ensuring compliance with security frameworks.`,
  'Product Manager': (skills, name) =>
    `Strategic Product Manager with a proven ability to align business objectives with user needs. Skilled in ${skills.slice(0, 3).join(', ')}, agile methodologies, and cross-functional leadership. Passionate about building products that make a meaningful impact.`,
  'Business Analyst': (skills, name) =>
    `Detail-oriented Business Analyst skilled in ${skills.slice(0, 3).join(', ')}. Experienced in eliciting requirements, process modeling, and translating business needs into actionable technical specifications. Strong communicator bridging the gap between stakeholders and development teams.`,
};

const DEFAULT_OBJECTIVE = (role, skills, name) =>
  `Enthusiastic ${role || 'professional'} with expertise in ${skills.length ? skills.slice(0, 3).join(', ') : 'various technologies'}. Driven by a passion for excellence and continuous improvement, seeking to contribute meaningfully to a forward-thinking organization while advancing my career.`;

export function generateObjective(role, skills = [], name = '') {
  const fn = OBJECTIVES[role] || DEFAULT_OBJECTIVE;
  const skillList = skills.length > 0 ? skills : ['JavaScript', 'problem-solving', 'team collaboration'];
  return fn(skillList, name);
}

const SKILL_MAP = {
  'Frontend Developer': ['React.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js', 'Redux', 'Webpack', 'Vite', 'Jest', 'Figma', 'REST APIs', 'GraphQL'],
  'Backend Developer': ['Node.js', 'Express.js', 'Python', 'Django', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'REST APIs', 'GraphQL', 'Microservices', 'JWT', 'AWS', 'Linux'],
  'Full Stack Developer': ['React.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'REST APIs', 'GraphQL', 'Next.js', 'Redis', 'Git', 'CI/CD', 'Tailwind CSS', 'Python'],
  'Data Scientist': ['Python', 'R', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'SQL', 'Tableau', 'Power BI', 'Jupyter', 'Statistics', 'Machine Learning', 'Data Visualization', 'Spark'],
  'Machine Learning Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'MLflow', 'Kubeflow', 'Docker', 'Kubernetes', 'AWS SageMaker', 'Feature Engineering', 'NLP', 'Computer Vision', 'SQL', 'Spark', 'Airflow'],
  'DevOps Engineer': ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'Azure', 'GCP', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Linux', 'Ansible', 'Prometheus', 'Grafana', 'Bash Scripting', 'Python'],
  'UI/UX Designer': ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Prototyping', 'User Research', 'Wireframing', 'Usability Testing', 'Design Systems', 'HTML/CSS', 'Responsive Design', 'Accessibility', 'Motion Design', 'Information Architecture'],
  'Mobile Developer': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Dart', 'Firebase', 'REST APIs', 'SQLite', 'Redux', 'Xcode', 'Android Studio', 'App Store Optimization', 'Push Notifications', 'TypeScript'],
  'Cloud Engineer': ['AWS', 'Azure', 'GCP', 'Terraform', 'CloudFormation', 'Kubernetes', 'Docker', 'IAM', 'VPC', 'Load Balancing', 'Serverless', 'Lambda', 'CI/CD', 'Python', 'Bash'],
  'Cybersecurity Analyst': ['Network Security', 'Penetration Testing', 'SIEM', 'Incident Response', 'Vulnerability Assessment', 'Nmap', 'Wireshark', 'Metasploit', 'Python', 'Linux', 'Firewalls', 'OWASP', 'SOC', 'Compliance', 'Forensics'],
  'Product Manager': ['Agile', 'Scrum', 'Jira', 'Roadmapping', 'User Stories', 'A/B Testing', 'Analytics', 'SQL', 'Figma', 'Stakeholder Management', 'Product Strategy', 'OKRs', 'Market Research', 'Communication'],
  'Business Analyst': ['Requirements Analysis', 'Process Modeling', 'SQL', 'Excel', 'Tableau', 'BPMN', 'Jira', 'Confluence', 'Agile', 'Wireframing', 'User Stories', 'Data Analysis', 'Communication', 'Stakeholder Management'],
};

export function suggestSkills(role) {
  return SKILL_MAP[role] || ['Communication', 'Problem Solving', 'Teamwork', 'Time Management', 'Adaptability'];
}

const IMPROVEMENT_PREFIXES = [
  'Architected and implemented',
  'Spearheaded development of',
  'Engineered a robust',
  'Designed and built',
  'Developed and deployed',
  'Built and optimized',
  'Created a scalable',
  'Delivered a high-performance',
];

const IMPROVEMENT_SUFFIXES = [
  ', resulting in improved user engagement and performance.',
  ', achieving significant reduction in load time and technical debt.',
  ', enabling seamless user experiences across all devices.',
  ', contributing to a 40% improvement in team productivity.',
  ', leveraging modern best practices and clean architecture principles.',
  ', demonstrating full-stack expertise and problem-solving capabilities.',
];

export function improveDescription(text) {
  if (!text || text.trim().length < 10) {
    return text;
  }
  // Strip existing description and rebuild with more professional language
  const cleaned = text.replace(/^(built|created|made|developed|worked on)\s+/i, '');
  const prefix = IMPROVEMENT_PREFIXES[Math.floor(Math.random() * IMPROVEMENT_PREFIXES.length)];
  const suffix = IMPROVEMENT_SUFFIXES[Math.floor(Math.random() * IMPROVEMENT_SUFFIXES.length)];
  const firstChar = cleaned.charAt(0).toLowerCase();
  return `${prefix} ${firstChar}${cleaned.slice(1).replace(/\.$/, '')}${suffix}`;
}

export function getResumeTips(completionPct) {
  if (completionPct < 20) {
    return [
      '💡 Start with your Personal Info — it\'s the foundation of your resume.',
      '📸 Add a professional profile photo to make a great first impression.',
      '🔗 Include your LinkedIn and GitHub to boost credibility.',
    ];
  } else if (completionPct < 40) {
    return [
      '🎯 Write a compelling Career Objective — use the AI Generate button!',
      '📚 List your most recent education first (reverse chronological order).',
      '⭐ Aim for 8-12 relevant skills for maximum impact.',
    ];
  } else if (completionPct < 60) {
    return [
      '🚀 Quantify your project impact (e.g., "reduced load time by 40%").',
      '🏷️ Use the AI Improve button to enhance your project descriptions.',
      '💼 Experience section is optional for freshers — focus on projects!',
    ];
  } else if (completionPct < 80) {
    return [
      '🏆 Add certifications from Coursera, AWS, or Google to stand out.',
      '📄 Preview your resume in all 3 templates before downloading.',
      '✅ Double-check spelling and ensure all dates are consistent.',
    ];
  } else {
    return [
      '🎉 Your resume looks great! Download it as a PDF when ready.',
      '🔄 Try switching templates to find the perfect look.',
      '📨 Tailor your Career Objective for each job application.',
    ];
  }
}

export function calculateCompletion(data) {
  let filled = 0;
  let total = 0;

  // Personal (6 key fields)
  const personalKeys = ['name', 'email', 'phone', 'location', 'jobTitle'];
  personalKeys.forEach(k => { total++; if (data.personal[k]) filled++; });

  // Objective
  total++; if (data.objective.text) filled++;

  // Education
  total++; if (data.education.length > 0) filled++;

  // Skills
  total++; if (data.skills.length >= 3) filled++;

  // Projects
  total++; if (data.projects.length > 0) filled++;

  // Experience (optional, counts partially)
  total += 0.5; if (data.experience.length > 0) filled += 0.5;

  // Certifications (optional)
  total += 0.5; if (data.certifications.length > 0) filled += 0.5;

  return Math.round((filled / total) * 100);
}
