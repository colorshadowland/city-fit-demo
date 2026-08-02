import type { Job } from '@/types/job'

export const jobs = [
  {
    id: 'tokyo-product-designer',
    companyName: 'Company A (Placeholder)',
    roleTitle: 'Product Designer',
    currentCity: 'Tokyo',
    annualSalary: 7_200_000,
    employmentType: 'Full-time',
    workStyleDescription:
      'A hybrid schedule with three office days and cross-functional product work.',
  },
  {
    id: 'osaka-operations-specialist',
    companyName: 'Company B (Placeholder)',
    roleTitle: 'Operations Specialist',
    currentCity: 'Osaka',
    annualSalary: 5_400_000,
    employmentType: 'Contract',
    workStyleDescription:
      'A structured office-based role with regular hours and regional travel.',
  },
  {
    id: 'sapporo-backend-engineer',
    companyName: 'Company C (Placeholder)',
    roleTitle: 'Backend Engineer',
    currentCity: 'Sapporo',
    annualSalary: 6_300_000,
    employmentType: 'Fixed-term',
    workStyleDescription:
      'A remote-friendly engineering role with occasional team days in the office.',
  },
  {
    id: 'nagoya-business-development-manager',
    companyName: 'Company D (Placeholder)',
    roleTitle: 'Business Development Manager',
    currentCity: 'Nagoya',
    annualSalary: 7_800_000,
    employmentType: 'Full-time',
    workStyleDescription:
      'A client-facing growth role with regional partnerships and regular travel.',
  },
  {
    id: 'sendai-financial-analyst',
    companyName: 'Company E (Placeholder)',
    roleTitle: 'Financial Analyst',
    currentCity: 'Sendai',
    annualSalary: 6_000_000,
    employmentType: 'Full-time',
    workStyleDescription:
      'An office-based planning role with predictable hours and quarterly reporting cycles.',
  },
  {
    id: 'yokohama-marketing-strategy-lead',
    companyName: 'Company F (Placeholder)',
    roleTitle: 'Marketing Strategy Lead',
    currentCity: 'Yokohama',
    annualSalary: 6_900_000,
    employmentType: 'Contract',
    workStyleDescription:
      'A flexible hybrid role focused on campaign planning and cross-team coordination.',
  },
] satisfies Job[]
