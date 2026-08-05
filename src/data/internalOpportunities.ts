import type { Job } from '@/types/job'

export const internalOpportunities = [
  {
    id: 'jp-renewable-project',
    companyName: 'J-POWER (Fictional Demo)',
    departmentOrBusinessArea: 'Renewable Energy Development',
    roleTitle: 'Project Coordination Specialist',
    currentCity: 'Tokyo (possible assignment)',
    annualSalary: 7_100_000,
    annualSalaryContext: 'Fictional annual salary context for demo comparison.',
    employmentType: 'Full-time',
    workStyleDescription:
      'A fictional hybrid coordination role supporting cross-functional renewable energy projects and periodic site visits.',
    internalOpportunity: true,
    demoData: true,
  },
  {
    id: 'jp-hydropower-planning',
    companyName: 'J-POWER (Fictional Demo)',
    departmentOrBusinessArea: 'Regional Generation Operations',
    roleTitle: 'Hydropower Operations Planner',
    currentCity: 'Hiroshima (possible assignment)',
    annualSalary: 6_400_000,
    annualSalaryContext: 'Fictional annual salary context for demo comparison.',
    employmentType: 'Full-time',
    workStyleDescription:
      'A fictional office-and-site planning role with regular hours, regional coordination, and occasional field travel.',
    internalOpportunity: true,
    demoData: true,
  },
  {
    id: 'jp-grid-transformation',
    companyName: 'J-POWER (Fictional Demo)',
    departmentOrBusinessArea: 'Power Systems and Digital Transformation',
    roleTitle: 'Grid Transformation Analyst',
    currentCity: 'Fukuoka (possible assignment)',
    annualSalary: 7_500_000,
    annualSalaryContext: 'Fictional annual salary context for demo comparison.',
    employmentType: 'Full-time',
    workStyleDescription:
      'A fictional flexible role combining data analysis, stakeholder workshops, and periodic collaboration at regional offices.',
    internalOpportunity: true,
    demoData: true,
  },
] satisfies Job[]
