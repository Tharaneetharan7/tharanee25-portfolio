import type { TimelineItem, Project, SkillColumn, StatItem } from "../types";

export const stats: StatItem[] = [
  { value: "10+", label: "Years in ERP delivery" },
  { value: "4", label: "Platforms — D365 F&O, AX2012, BC, SAP FICO" },
  { value: "2", label: "Enterprise clients — Fonterra, Tesla" },
  { value: "MIT", label: "Data Science & AI, in progress" },
];

export const timeline: TimelineItem[] = [
  {
    period: "2014 – 2023",
    title: "ERP Consulting Career",
    org: "Dynamics 365 F&O · AX 2012 · Business Central · SAP FICO",
    description:
      "A decade configuring and supporting finance and operations systems for enterprise clients, including Fonterra and Tesla — chart of accounts design, master data governance, UAT cycles, and the unglamorous work of making transactional data trustworthy.",
    tags: ["Finance & Controlling", "Master Data", "UAT / SIT", "Stakeholder Management"],
    variant: "erp",
  },
  {
    period: "2024 – Present",
    title: "Master of IT, Data Science & AI",
    org: "Auckland Institute of Studies",
    description:
      "Returned to study to formalise the analytical instincts ERP work had already taught me — moving from \"is this transaction correct\" to \"what does this data predict.\"",
    tags: ["Python", "Statistics", "Machine Learning"],
    variant: "erp",
  },
  {
    period: "Current",
    title: "Business Analyst Intern",
    org: "Soul IT Ltd — Financial Services Client",
    description:
      "Applying both backgrounds at once: requirements gathering and stakeholder analysis for a financial services client, with an analytical lens shaped by ERP and a growing data science toolkit.",
    tags: ["Business Analysis", "Requirements", "Financial Services"],
    variant: "data",
  },
];

export const projects: Project[] = [
  {
    index: "01 / forecasting",
    title: "Renewable Energy Forecasting",
    description:
      "LSTM and CNN-LSTM models built to forecast renewable energy output from time-series data, comparing architectures for accuracy and stability over different horizons.",
    tags: ["LSTM", "CNN-LSTM", "Time Series"],
  },
  {
    index: "02 / classification",
    title: "Customer Churn Prediction",
    description:
      "XGBoost and an ANN-MLP model trained to predict customer churn, with feature importance work used to translate model output into business-readable retention signals.",
    tags: ["XGBoost", "ANN / MLP", "Feature Engineering"],
  },
  {
    index: "03 / segmentation",
    title: "Customer Segmentation",
    description:
      "K-Means clustering combined with Apriori association rule mining to segment customers and surface purchasing patterns for targeted strategy.",
    tags: ["K-Means", "Apriori", "Unsupervised Learning"],
  },
  {
    index: "04 / vision",
    title: "Lung Cancer Image Classification",
    description:
      "A CNN trained on medical imaging data to classify lung cancer cases, with attention to data preprocessing and evaluation given the sensitivity of the domain.",
    tags: ["CNN", "Computer Vision", "Medical Imaging"],
  },
  {
    index: "05 / dashboarding",
    title: "Power BI Dashboards",
    description:
      "Iteratively refined business dashboards — including a full Amazon India sales analysis — taken through multiple rounds of feedback to portfolio-ready quality.",
    tags: ["Power BI", "DAX", "Data Storytelling"],
  },
  {
    index: "06 / tooling",
    title: "Automation & ATS Tooling",
    description:
      "Python and Playwright automation scripts, plus an ATS scoring tool built on the Anthropic API to help tailor job applications against role requirements.",
    tags: ["Python", "Playwright", "Anthropic API"],
  },
];

export const skillColumns: SkillColumn[] = [
  {
    title: "ERP & Systems",
    variant: "erp",
    skills: [
      { name: "Dynamics 365 F&O", level: 8 },
      { name: "AX 2012", level: 7 },
      { name: "Business Central", level: 7 },
      { name: "SAP FICO", level: 6 },
      { name: "Business & Systems Analysis", level: 8 },
    ],
  },
  {
    title: "Data & AI",
    variant: "data",
    skills: [
      { name: "Python", level: 8 },
      { name: "Machine Learning (XGBoost, CNN, LSTM)", level: 7 },
      { name: "SQL & Data Modelling", level: 7 },
      { name: "Power BI", level: 8 },
      { name: "Anthropic / LLM Tooling", level: 6 },
    ],
  },
];
