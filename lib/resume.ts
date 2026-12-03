export type ExperienceEntry = {
  role: string
  organization: string
  period: string
  highlights: readonly string[]
}

export type ProjectEntry = {
  name: string
  stack: string
  highlights: readonly string[]
}

export type SkillCategory = {
  label: string
  items: readonly string[]
}

export const CONTACT = {
  location: 'Hyderabad, India',
  email: 'armaankoyalkar@gmail.com',
} as const

export const TAGLINE = 'Building practical technology solutions and always learning new ones'

export const HEADLINE = 'IT undergraduate specializing in Full-Stack Development, AI/ML, and DevOps.'

export const CARD_FOCUS: readonly string[] = ['Full-Stack', 'AI/ML', 'DevOps', 'AWS', 'React', 'Python']

export const SUMMARY =
  'Information Technology undergraduate with hands-on experience in full-stack development, cloud infrastructure, DevOps, and AI/ML. Built and deployed multi-tier AWS applications with Terraform and Jenkins/Docker CI/CD, MERN and Python (Flask/FastAPI) web applications, and production-style ML systems including a Grad-CAM-explained retinal-disease classifier and a learning-to-rank music recommender. Seeking software engineering, cloud/DevOps, or ML engineering roles.'

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    role: 'Cloud Infrastructure & DevOps Intern',
    organization: 'Blackbucks Education Pvt. Ltd.',
    period: 'May – Aug 2026',
    highlights: [
      'Built an end-to-end CI/CD pipeline with Jenkins: containerized the application with Docker on an EC2 build server, pushed images to Docker Hub, and automated deployment for zero-touch releases.',
      'Automated instance provisioning with EC2 user-data scripts and validated health checks, load balancing, and Auto Scaling recovery under simulated failures.',
      'Worked across the broader AWS stack — IAM, S3, Lambda, API Gateway, DynamoDB, ECS/EKS, and CloudFormation — with a focus on security, high availability, and disaster recovery patterns.',
    ],
  },
  {
    role: 'MERN Full-Stack Intern',
    organization: 'EduSkills Foundation',
    period: 'Apr – Jun 2025',
    highlights: [
      'Built full-stack web applications with React, Node.js, Express.js, and MongoDB, implementing REST APIs and modern JavaScript development practices in an industry-oriented program.',
    ],
  },
]

export const PROJECTS: readonly ProjectEntry[] = [
  {
    name: 'Automated Diagnosis of Eye Diseases from Retinal Images',
    stack: 'Python, TensorFlow, MobileNetV2, OpenCV, Flask, React, MongoDB',
    highlights: [
      'Built an AI-based web application to detect Cataract, Glaucoma, and Diabetic Retinopathy from grayscale retinal images using fine-tuned MobileNetV2 deep learning model with CLAHE preprocessing.',
      'Developed a Flask REST API backend with a React frontend, and MongoDB; integrated Grad-CAM visualization to generate heatmaps highlighting disease regions, alongside confidence score, severity level, and medical advice.',
    ],
  },
  {
    name: 'AI Music Recommendation System',
    stack: 'Python, gensim, LightGBM, FastAPI, SQLite, Spotify API, Docker',
    highlights: [
      'Built a two-stage recommender trained on 1M Spotify playlists: item2vec (Word2Vec) embeddings retrieve ~300 candidates by taste-vector similarity, then a LightGBM lambdarank model re-orders them, with MMR diversity and per-artist caps.',
      'Tripled recall@30 over a popularity baseline (0.20 → 0.61 on held-out playlist continuation, with NDCG@30 tracked per build) and validated the pipeline with 64 pytest tests run in GitHub Actions CI.',
      'Integrated Spotify OAuth (PKCE) to ingest and recency-weight a user\'s listening history into seed profiles; logged feedback in SQLite to retrain the ranker.',
    ],
  },
  {
    name: 'Multi-Tier AWS Web Application',
    stack: 'AWS, Terraform, EC2, ALB, VPC, RDS MySQL, Flask, Auto Scaling',
    highlights: [
      'Designed and deployed a multi-tier AWS application using Terraform with public/private subnets, Application Load Balancer, EC2 Auto Scaling, private RDS MySQL, NAT Gateway, IAM, and Security Groups.',
      'Developed a Flask task management application with Gunicorn and automated EC2 provisioning using user-data; validated load balancing, health checks, and Auto Scaling recovery.',
    ],
  },
  {
    name: 'Apparel Artisan — E-Commerce Platform',
    stack: 'React, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs',
    highlights: [
      'Built and developed a full-stack MERN store with product catalog, per-user persistent cart validated against live stock, checkout that decrements inventory and creates orders and order history.',
      'Implemented JWT-based authentication, bcryptjs password hashing, and a modular React Router.',
    ],
  },
]

export const EDUCATION = {
  degree: 'B.E. Information Technology',
  school: 'Matrusri Engineering College, Hyderabad',
  period: '2023 – 2027',
} as const

export const TECHNICAL_SKILLS: readonly SkillCategory[] = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'Java', 'C/C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'Web & Backend',
    items: ['React.js', 'TailwindCSS', 'Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs', 'MongoDB', 'MySQL', 'JWT', 'Socket.IO'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Git', 'Maven'],
  },
  {
    label: 'Machine Learning',
    items: ['TensorFlow', 'Keras', 'LightGBM', 'gensim', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'Grad-CAM', 'learning-to-rank'],
  },
]
