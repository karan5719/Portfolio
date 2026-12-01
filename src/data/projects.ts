export interface Project {
  title: string
  description: string
  image: string
  tags: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: "Finance Dashboard",
    description: "A full-stack financial management platform with transaction tracking, role-based access, JWT authentication, PostgreSQL storage, analytics dashboards, and data visualization.",
    image: "/projects/finance-dashboard.svg",
    tags: ["React", "FastAPI", "PostgreSQL", "JWT", "Docker"],
    github: "https://github.com/karan5719/Finance_dashboard",
    demo: "https://finance-dashboard-two-tan.vercel.app/login"
  },
  {
    title: "Sanskrit NLP Pipeline",
    description: "A deployed Sanskrit NLP toolkit combining hybrid BiLSTM sandhi splitting, CRF POS tagging, reverse joining, optional AI sloka analysis, and multi-language translation.",
    image: "/projects/sanskrit-nlp.svg",
    tags: ["Python", "PyTorch", "CRF", "BiLSTM", "Gradio", "NLP"],
    github: "https://github.com/karan5719/ML--BASED-SANSKRIT-SANDHI-ANALYZER-",
    demo: "https://huggingface.co/spaces/karan5719/MLBasedSanskritAnalyazer"
  },
  {
    title: "RAG Project",
    description: "A production-oriented retrieval-augmented generation system using hybrid BM25 and vector retrieval, cross-encoder reranking, citation verification, evaluation metrics, and Langfuse monitoring.",
    image: "/projects/rag-project.svg",
    tags: ["Python", "Llama 3.2", "ChromaDB", "RAG", "Langfuse", "Docker"],
    github: "https://github.com/karan5719/RAG_Project"
  },
  {
    title: "WindCast Monitor",
    description: "A Next.js forecast monitoring dashboard that compares UK wind generation with BMRS forecasts, filters configurable horizons, and visualizes forecast accuracy and reliable capacity.",
    image: "/projects/wind-monitor.svg",
    tags: ["Next.js", "TypeScript", "Recharts", "Python", "Time-Series"],
    github: "https://github.com/karan5719/wind-forecast-app",
    demo: "https://wind-forecast-app-gamma.vercel.app"
  },
  {
    title: "Library Management System",
    description: "Developed a production-ready library management system using Flask and MySQL with role-based access control. Automated backend workflows for book reservations, circulation management, and fine computation. Hosted scalable backend services on Railway using Gunicorn.",
    image: "/projects/library-management.svg",
    tags: ["Python", "Flask", "MySQL", "Jinja2", "Gunicorn", "Railway"],
    github: "https://github.com/karan5719/Library_management_system",
    demo: "https://librarymanagementsystem-production-86b1.up.railway.app"
  },
  {
    title: "Modern Portfolio Website",
    description: "A responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features smooth animations, modern design, dark theme, and seamless user experience. Includes sections for projects, skills, and a contact form.",
    image: "/projects/portfolio.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/karan5719/Portfolio",
    demo: "https://portfoliohimans.netlify.app/"
  }
]
