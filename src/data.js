// All content comes from the resume. Add real repo / live URLs to projects below when you have them.
export const profile = {
  name: 'Divyanshu Sharma',
  email: 'divyanshu983770@gmail.com',
  location: 'Bilsi, Budaun, Uttar Pradesh, India',
  linkedin: 'https://www.linkedin.com/in/divyanshu-sharma-452707256',
  github: 'https://github.com/Divyanshu9837',
  resume: '/Divyanshu_Sharma_Resume.pdf',
}

export const skills = [
  { name: 'Java', icon: 'coffee', note: 'Spring Boot, Hibernate/JPA, JUnit, Mockito' },
  { name: 'Data Structures & Algorithms', icon: 'binary', note: '250+ problems on LeetCode and GeeksforGeeks' },
  { name: 'React.js', icon: 'atom', note: 'Component-driven UIs integrated with REST APIs' },
  { name: 'JavaScript', icon: 'braces', note: 'Frontend and Node.js backend development' },
  { name: 'Node.js', icon: 'server', note: 'RESTful services, WebSocket, JWT' },
  { name: 'Express.js', icon: 'terminal', note: 'REST APIs and role-based access control' },
  { name: 'MongoDB', icon: 'database', note: 'Schema design with referential integrity' },
  { name: 'HTML & CSS', icon: 'globe', note: 'HTML5, CSS3, Bootstrap, responsive layouts' },
  { name: 'Git & GitHub', icon: 'git', note: 'Git workflows, code reviews, open source' },
]

export const projects = [
  {
    title: 'Interview Shield',
    desc: 'A real-time interview monitoring system. A Chrome Extension captures candidate signals (tab switches, pastes, typing anomalies) and streams them over WebSocket to a React dashboard, where a rule-based engine computes a live 0-100 suspicion score per session.',
    tech: ['Java', 'Spring Boot', 'MongoDB', 'WebSocket', 'React.js', 'Chrome Extension'],
    repo: '', live: '',
  },
  {
    title: 'NetGlobalConnect',
    desc: 'A real-time social platform with WebSocket instant messaging, a multimedia activity feed, and JWT authentication with Role-Based Access Control securing every API endpoint. Built end to end across frontend, backend and database.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    repo: '', live: '',
  },
  {
    title: 'Millet Value Chain',
    desc: 'A QR-based traceability system that tracks product batches from harvest to distribution and stores origin, quality and provenance data. Firebase powers real-time sync and authentication, plus one-click SOS alerts to pre-defined contacts.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Firebase', 'QR Traceability'],
    repo: '', live: '',
  },
]

export const experience = [
  { role: 'Full Stack Web Development Intern', org: 'Global Next Consulting India Pvt. Ltd. (Remote)', date: '07/2025 - 08/2025', text: 'Built REST APIs with Node.js and Express.js, modeled MongoDB schemas, and developed reusable React.js interfaces.' },
  { role: 'Software Development Intern', org: 'GNCIPL, Noida', date: '01/2025 - 07/2025', text: 'Built Spring Boot and Hibernate/JPA REST APIs, optimized SQL queries, and wrote JUnit and Mockito tests.' },
]

export const education = {
  degree: 'Bachelor of Technology in Computer Science & Engineering',
  school: 'Dr. A. P. J. Abdul Kalam Technical University, Lucknow, India',
  years: '2022 - 2026',
  cgpa: '7.1',
}

export const achievements = [
  { icon: 'award', title: 'OCI Certified Developer Professional', text: 'Oracle Cloud Infrastructure certification.' },
  { icon: 'pr', title: 'Hacktoberfest contributor', text: '8+ pull requests accepted on GitHub.' },
  { icon: 'trophy', title: 'Top 60 in a global Codeathon', text: 'Ranked among the top 60 students worldwide.' },
  { icon: 'code', title: '250+ DSA problems solved', text: 'Across LeetCode and GeeksforGeeks.' },
]
