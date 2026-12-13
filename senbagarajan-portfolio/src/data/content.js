export const profile = {
  name: 'Senbagarajan S',
  title: 'Java Full-Stack Developer',
  subtitle: 'Spring Boot · AI Integration',
  supportingIdentity:
    'Computer Science Engineering Student · Backend Developer · AI/ML Enthusiast',
  email: 'senbagarajan.coder@gmail.com',
  phone: '+91 8778599622',
  phoneHref: '+918778599622',
  github: 'https://github.com/Senbagarajan2807',
  linkedin: 'https://www.linkedin.com/in/senbagarajan-s/',
  resume: '/resume.pdf',
  location: 'Tamil Nadu, India',
}

export const heroStack = ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'AI/ML']

export const about = {
  lead: 'I build the parts of software that have to be correct — the services, the data models, the APIs that everything else depends on.',
  paragraphs: [
    "I'm a Computer Science Engineering student at Government College of Engineering, Tirunelveli, with a focus on backend engineering. Most of my work lives on the server side: designing REST APIs with Spring Boot, modelling data with JPA and Hibernate, and persisting it cleanly in PostgreSQL.",
    'Alongside backend development I work across the full stack with React on the frontend, and I spend a good amount of time on AI integration — connecting language models to real data through retrieval-augmented generation so that software can reason over documents, not just store them.',
  ],
}

export const skillGroups = [
  {
    label: 'Programming',
    items: [
      { name: 'Java', level: 'core' },
      { name: 'Python', level: 'core' },
      { name: 'JavaScript', level: 'working' },
      { name: 'C', level: 'core' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Spring Boot', level: 'core' },
      { name: 'Spring MVC', level: 'working' },
      { name: 'Spring Data JPA', level: 'core' },
      { name: 'Hibernate', level: 'working' },
      { name: 'REST APIs', level: 'core' },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'React', level: 'working' },
      { name: 'HTML', level: 'core' },
      { name: 'CSS', level: 'core' },
      { name: 'JavaScript', level: 'working' },
    ],
  },
  {
    label: 'Database',
    items: [
      { name: 'PostgreSQL', level: 'core' },
      { name: 'SQL', level: 'core' },
    ],
  },
  {
    label: 'AI / ML',
    items: [
      { name: 'Machine Learning', level: 'core' },
      { name: 'Deep Learning', level: 'core' },
      { name: 'NLP', level: 'learning' },
      { name: 'Generative AI', level: 'core' },
      { name: 'LangChain', level: 'core' },
      { name: 'RAG', level: 'core' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'Git', level: 'core' },
      { name: 'GitHub', level: 'core' },
      { name: 'Docker', level: 'learning' },
      { name: 'Postman', level: 'working' },
      { name: 'VS Code', level: 'core' },
      { name: 'IntelliJ IDEA', level: 'core' },
    ],
  },
]

export const levelLabels = {
  core: 'Comfortable',
  working: 'Working knowledge',
  learning: 'Learning',
}

export const projects = [
  {
    id: 'rag-pdf',
    name: 'AI-Powered PDF Question Answering',
    tag: 'AI / RAG',
    status: 'In Progress',
    accent: 'teal',
    problem:
      'Long PDFs hold answers that are slow to find by reading — you need to ask a question and get a grounded answer back.',
    description:
      'A retrieval-augmented generation (RAG) pipeline that ingests PDF documents, splits them into chunks, embeds them into a vector store, and answers natural-language questions using the retrieved context so responses stay grounded in the source document.',
    features: [
      'PDF ingestion and text chunking',
      'Embedding + vector similarity retrieval',
      'Context-grounded question answering over documents',
      'LangChain-based orchestration of the RAG flow',
    ],
    stack: ['Python', 'LangChain', 'Generative AI', 'Vector Store', 'NLP'],
    flow: {
      label: 'RAG pipeline',
      stages: ['PDF', 'Chunk', 'Embed', 'Retrieve', 'LLM Answer'],
    },
    repo: 'https://github.com/Senbagarajan2807/ai-pdf-rag-bot', 
    demo: null,
  },
  {
    id: 'book-api',
    name: 'Book Management REST API',
    tag: 'Backend',
    status: 'Project',
    accent: 'slate',
    problem:
      'A catalogue of books needs a clean, predictable API to create, read, update and delete records reliably.',
    description:
      'A RESTful backend service for managing a book collection, built with Spring Boot. It exposes CRUD endpoints backed by Spring Data JPA and Hibernate, with data persisted in a relational database — a focused study in layered backend architecture and REST design.',
    features: [
      'CRUD REST endpoints for book resources',
      'Entity + repository layering with Spring Data JPA',
      'Object–relational mapping via Hibernate',
      'Relational persistence (PostgreSQL / SQL)',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'REST', 'SQL'],
    flow: {
      label: 'Request flow',
      stages: ['Client', 'Controller', 'Service', 'Repository', 'PostgreSQL'],
    },
    repo: 'https://github.com/Senbagarajan2807/Springboot-Backend-Learning', 
    demo: null,
  },
  {
    id: 'java-networks',
    name: 'Java Computer Networks',
    tag: 'Systems',
    status: 'Academic',
    accent: 'teal',
    problem:
      'Networking concepts are easier to understand when you implement them rather than only read about them.',
    description:
      'A set of Java programs exploring computer-networking fundamentals — working directly with sockets and the mechanics of how data moves between machines. Built as hands-on practice alongside coursework in computer networks.',
    features: [
      'Socket-level networking in Java',
      'Client–server communication patterns',
      'Hands-on exploration of networking fundamentals',
    ],
    stack: ['Java', 'Networking', 'Sockets'],
    repo: 'https://github.com/Senbagarajan2807/java-computer-networks', // TODO: exact repo URL
    demo: null,
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    tag: 'Frontend',
    status: 'Practice Project',
    accent: 'slate',
    problem:
      'Getting fluent with React means building real component-driven UI and managing state by hand.',
    description:
      'A React practice application for working through component composition, state management and UI interaction patterns. Built to strengthen frontend fundamentals and the React mental model.',
    features: [
      'Component-based UI architecture',
      'React state and interaction handling',
      'Hands-on practice with the React ecosystem',
    ],
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
    repo: 'https://github.com/Senbagarajan2807/taskflow-react-practice', 
    demo: null,
  },
  {
    id: 'ds-project',
    name: 'DS_Project — Deep Learning',
    tag: 'AI / ML',
    status: 'Practice Project',
    accent: 'teal',
    problem:
      'Deep learning is best learned by training models end to end, not just studying the theory.',
    description:
      'An exploratory deep-learning project used to study neural-network models and the data-science workflow — from preparing data through training and evaluating a model. A learning-focused project in the AI/ML space.',
    features: [
      'Neural-network model experimentation',
      'Data preparation and training workflow',
      'Hands-on deep-learning practice',
    ],
    stack: ['Python', 'Deep Learning', 'Machine Learning'],
    repo: 'https://github.com/Senbagarajan2807/DS_Project', 
    demo: null,
  },
]

export const engineeringFocus = [
  {
    title: 'Data Structures & Algorithms',
    note: 'Building a dependable problem-solving foundation.',
  },
  {
    title: 'Object-Oriented Programming',
    note: 'Designing with clean abstractions and responsibilities.',
  },
  {
    title: 'DBMS & Database Design',
    note: 'Schema design, relationships and query thinking.',
  },
  {
    title: 'REST API Development',
    note: 'Predictable, well-structured service interfaces.',
  },
  {
    title: 'Low-Level Design',
    note: 'Turning requirements into clean class structures.',
  },
  {
    title: 'System Design Fundamentals',
    note: 'How components scale and fit together.',
  },
  {
    title: 'Computer Networks',
    note: 'How data actually moves across machines.',
  },
]

export const education = {
  institution: 'Government College of Engineering, Tirunelveli',
  degree: 'B.E. Computer Science and Engineering',
  graduation: 'Expected 2028',
  note: 'Currently pursuing my undergraduate degree, with a focus on backend engineering and applied AI.',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Focus', href: '#focus' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
