import { TimelineItem, ProjectDetail, Skill } from './types';

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: 1,
    title: "SNIST Placement Committee Member",
    duration: "Dec 2024 - Present",
    objective: "Managing internal affairs and organized events to enhance student networking and career development.",
    topics: [
      "Contributing to successful placement drives",
      "Demonstrated strong communication and interpersonal skills",
      "Coordinating with students and industry professionals",
      "Organizing events for career development"
    ],
    handsOn: [
      "Event Management",
      "Professional Networking",
      "Strategic Planning"
    ]
  },
  {
    id: 2,
    title: "B.Tech in Electronics and Computer Engineering",
    duration: "2022 - 2026 (Expected)",
    objective: "Sreenidhi Institute of Science and Technology (SNIST).",
    topics: [
      "Focus on Artificial Intelligence and Machine Learning",
      "Strong foundation in algorithm development",
      "Data-driven modeling and problem-solving",
      "Electronics and Computer Engineering core concepts"
    ],
    handsOn: [
      "AI/ML Foundations",
      "Python Programming",
      "SQL Database Management"
    ]
  }
];

export const PROJECTS: ProjectDetail[] = [
  {
    id: 1,
    title: "Enterprise RAG Pipeline",
    description: "Developed a Retrieval-Augmented Generation system for querying private document repositories with high precision and source attribution.",
    skills: ["NLP", "Vector DB", "LLM"],
    frameworks: ["Gemini AI", "ChromaDB", "Python"],
    level: "Enterprise",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2000",
    useCase: "Organizations struggle to extract insights from massive internal documentation. This RAG system allows users to ask natural language questions and receive answers grounded in their own data.",
    highlights: [
      "Implemented semantic search using Gemini embeddings.",
      "Built a custom retrieval pipeline with ChromaDB vector store.",
      "Integrated source citation for verifiable AI responses."
    ]
  },
  {
    id: 2,
    title: "Brain Stroke Prediction",
    description: "A medical diagnostic tool using stacking ensemble techniques to predict the likelihood of a stroke based on clinical parameters.",
    skills: ["Machine Learning", "Ensemble Learning", "Healthcare AI"],
    frameworks: ["Scikit-Learn", "XGBoost", "StackingClassifier"],
    level: "Personal",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=2000",
    useCase: "Early detection of stroke risk can save lives. This project uses a stacked ensemble of models (Random Forest, XGBoost, and Logistic Regression) to achieve superior predictive accuracy over single-model approaches.",
    highlights: [
      "Developed a stacking ensemble model for improved diagnostic accuracy.",
      "Performed extensive feature engineering on clinical datasets.",
      "Achieved high sensitivity and specificity in stroke risk assessment."
    ]
  },
  {
    id: 3,
    title: "Weather Classification System",
    description: "Machine learning classification model for predicting weather categories based on historical meteorological data.",
    skills: ["Machine Learning", "Classification", "Data Analysis"],
    frameworks: ["Scikit-Learn", "Pandas", "NumPy"],
    level: "Personal",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&q=80&w=2000",
    useCase: "Predicting specific weather states (Sunny, Rainy, Cloudy) is essential for daily planning and safety. This project implements a classification approach to categorize weather conditions based on atmospheric features.",
    highlights: [
      "Developed a multi-class classification model for weather state prediction.",
      "Implemented feature selection to identify key meteorological drivers.",
      "Optimized model performance using cross-validation and hyperparameter tuning."
    ]
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: "Python", category: 'Language' },
  { name: "Java", category: 'Language' },
  { name: "C", category: 'Language' },
  
  // Frameworks
  { name: "Tensorflow", category: 'Framework' },
  { name: "Pytorch", category: 'Framework' },
  { name: "Scikit-learn", category: 'Framework' },
  { name: "Numpy", category: 'Framework' },
  { name: "Pandas", category: 'Framework' },
  { name: "Flask", category: 'Framework' },
  { name: "Keras", category: 'Framework' },
  { name: "OpenCV", category: 'Framework' },
  { name: "Hugging Face Transformers", category: 'Framework' },

  // Technologies
  { name: "Machine Learning", category: 'Technology' },
  { name: "Deep Learning", category: 'Technology' },
  { name: "MySQL", category: 'Technology' },
  { name: "LLMs", category: 'Technology' },
  { name: "Natural Language Processing", category: 'Technology' },
  { name: "Computer Vision", category: 'Technology' },
];