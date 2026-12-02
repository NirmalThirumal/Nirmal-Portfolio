
import crowdWeb from '../assets/images/projects/Proactive Crowd Safety/user-web-interface.png';
import crowdVisualization from '../assets/images/projects/Proactive Crowd Safety/2D&3D-crowd-visualization-interface.png';
import crowdAnalysis from '../assets/images/projects/Proactive Crowd Safety/crowd-density-analysis.png';

import becWorkbench from '../assets/images/projects/Phishing & BEC Investigative System/bec-investigation-workbench.png';
import becTriage from '../assets/images/projects/Phishing & BEC Investigative System/legitimate-email-triage.png';

import loanInterface from '../assets/images/projects/Loan Approval & Eligibility System/loan-prediction-interface.png';
import loanResult from '../assets/images/projects/Loan Approval & Eligibility System/prediction-result.png';
import loanDashboard from '../assets/images/projects/Loan Approval & Eligibility System/model-performance-dashboard.png';

export const projects = [
  {
    title: 'Proactive Crowd Safety',
    category: 'Deep Learning',

    description:
      'A real-time crowd monitoring and emergency response system that combines crowd density estimation, congestion detection, and predictive analysis to support proactive crowd management.',

    highlights: [
      'Implemented crowd density estimation using CSRNet.',
      'Integrated GPS tracking and DBSCAN clustering for congestion detection and prediction.',
      'Developed LLM-driven CCTV insights and 2D/3D crowd visualization.',
      'Implemented automated alert dispatch using Firebase Cloud Messaging.',
    ],

    technologies: [
      'Python',
      'Deep Learning',
      'CSRNet',
      'Agentic AI',
      'GPS',
      'DBSCAN',
      'LLM',
      'Firebase Cloud Messaging',
    ],

    screenshots: [
      {
        src: crowdWeb,
        alt: 'Proactive Crowd Safety web dashboard showing the user interface',
      },
      {
        src: crowdVisualization,
        alt: 'Proactive Crowd Safety dashboard displaying 2D and 3D crowd visualization',
      },
      {
        src: crowdAnalysis,
        alt: 'Crowd density analysis interface for monitoring crowd distribution',
      },
    ],

    githubUrl: '',
  },

  {
    title: 'Phishing & BEC Investigative System',
    category: 'Artificial Intelligence',

    description:
      'An AI-powered email security system designed to detect phishing emails and fraudulent business communications through automated investigation, threat intelligence, and explainable risk assessment.',

    highlights: [
      'Implemented XGBoost-based NLP classification for phishing detection.',
      'Applied Isolation Forest for anomaly detection.',
      'Built multi-agent investigation workflows using LangGraph.',
      'Integrated ChromaDB-based threat intelligence RAG and real-time Gmail monitoring.',
      'Generated LLM-driven threat assessments and explainable risk reports.',
    ],

    technologies: [
      'Python',
      'XGBoost',
      'NLP',
      'Isolation Forest',
      'LangGraph',
      'ChromaDB',
      'RAG',
      'LLM',
      'IMAP',
    ],

    screenshots: [
      {
        src: becWorkbench,
        alt: 'Phishing and Business Email Compromise investigation workbench',
      },
      {
        src: becTriage,
        alt: 'Email triage interface displaying legitimate email classification',
      },
    ],

    githubUrl:
      'https://github.com/NirmalThirumal/Phishing-Business-Email-Compromise-Investigative-System',
  },

  {
    title: 'Loan Approval & Eligibility System',
    category: 'Machine Learning',

    description:
      'A machine learning-based loan eligibility prediction system that evaluates applicants using financial and personal information to estimate loan approval outcomes.',

    highlights: [
      'Developed a loan eligibility prediction model using Random Forest.',
      'Performed data preprocessing and hyperparameter tuning.',
      'Applied classification threshold optimization to improve prediction performance.',
      'Integrated SHAP-based explainable AI for feature-level prediction insights.',
    ],

    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'Random Forest',
      'SHAP',
      'Streamlit',
    ],

    screenshots: [
      {
        src: loanInterface,
        alt: 'Loan eligibility application interface showing applicant input fields',
      },
      {
        src: loanResult,
        alt: 'Loan eligibility system displaying a prediction result',
      },
      {
        src: loanDashboard,
        alt: 'Machine learning model performance dashboard for loan prediction',
      },
    ],

    githubUrl:
      'https://github.com/NirmalThirumal/Loan-Approval-System',
  },
];
