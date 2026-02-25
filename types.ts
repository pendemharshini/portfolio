import React from 'react';

export interface TimelineItem {
  id: number;
  title: string;
  duration: string;
  objective: string;
  topics: string[];
  handsOn: string[];
}

export interface ProjectDetail {
  id: number;
  title: string;
  description: string;
  skills: string[];
  frameworks: string[];
  level: 'Personal' | 'Client' | 'Enterprise';
  image: string;
  useCase: string;
  highlights: string[];
}

export interface PortfolioStat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface Skill {
  name: string;
  category: 'Language' | 'Framework' | 'Technology';
}