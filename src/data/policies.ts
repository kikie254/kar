export interface PolicyArea {
  id: string;
  title: string;
  icon: string;
  description: string;
  status: 'pending' | 'published';
  content?: string;
}

export const policyData: PolicyArea[] = [
  {
    id: 'agriculture',
    title: 'Agriculture',
    icon: 'Wheat',
    description: 'Policy positions on agricultural development and food security.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: 'Heart',
    description: 'Policy positions on health services and community wellness.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'infrastructure',
    title: 'Roads & Infrastructure',
    icon: 'Construction',
    description: 'Policy positions on roads, bridges, and infrastructure development.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'water',
    title: 'Water',
    icon: 'Droplets',
    description: 'Policy positions on water access and management.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'education',
    title: 'Education',
    icon: 'GraduationCap',
    description: 'Policy positions on education and skills development.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'youth',
    title: 'Youth & Enterprise',
    icon: 'Users',
    description: 'Policy positions on youth empowerment and economic opportunities.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'tourism',
    title: 'Tourism & Sports',
    icon: 'Mountain',
    description: 'Policy positions on tourism development and sports.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  },
  {
    id: 'governance',
    title: 'Governance & Accountability',
    icon: 'Scale',
    description: 'Policy positions on transparent governance and public accountability.',
    status: 'pending',
    content: 'Candidate-approved policy content is pending publication. This category represents a proposed content area, not a confirmed policy position.'
  }
];
