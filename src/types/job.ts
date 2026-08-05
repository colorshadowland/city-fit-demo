export type EmploymentType = 'Full-time' | 'Contract' | 'Fixed-term'

export type Job = {
  id: string
  companyName: string
  roleTitle: string
  currentCity: string
  annualSalary: number
  employmentType: EmploymentType
  workStyleDescription: string
  departmentOrBusinessArea?: string
  annualSalaryContext?: string
  internalOpportunity?: true
  demoData?: true
}
