export const defaultResumeData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    photo: null,
    jobTitle: '',
  },
  objective: {
    text: '',
  },
  education: [],
  skills: [],
  projects: [],
  experience: [],
  certifications: [],
};

export const emptyEducation = () => ({
  id: crypto.randomUUID(),
  degree: '',
  school: '',
  location: '',
  startYear: '',
  endYear: '',
  gpa: '',
  description: '',
});

export const emptyProject = () => ({
  id: crypto.randomUUID(),
  title: '',
  description: '',
  techStack: [],
  liveUrl: '',
  githubUrl: '',
});

export const emptyExperience = () => ({
  id: crypto.randomUUID(),
  company: '',
  role: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  bullets: [''],
});

export const emptyCertification = () => ({
  id: crypto.randomUUID(),
  name: '',
  issuer: '',
  date: '',
  url: '',
});

export const STEPS = [
  { id: 'personal', label: 'Personal Info', icon: 'User' },
  { id: 'objective', label: 'Career Objective', icon: 'Target' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'skills', label: 'Skills', icon: 'Zap' },
  { id: 'projects', label: 'Projects', icon: 'FolderOpen' },
  { id: 'experience', label: 'Experience', icon: 'Briefcase' },
  { id: 'certifications', label: 'Certifications', icon: 'Award' },
];

export const TEMPLATES = [
  { id: 'minimal', label: 'Minimal', color: '#6366f1' },
  { id: 'professional', label: 'Professional', color: '#0f172a' },
  { id: 'creative', label: 'Creative', color: '#ec4899' },
];

export const JOB_ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Machine Learning Engineer',
  'DevOps Engineer',
  'UI/UX Designer',
  'Mobile Developer',
  'Cloud Engineer',
  'Cybersecurity Analyst',
  'Product Manager',
  'Business Analyst',
];
