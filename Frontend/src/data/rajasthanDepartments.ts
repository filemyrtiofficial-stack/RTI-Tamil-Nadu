/**
 * Tamil Nadu Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface JammuAndKashmirDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Tamil Nadu)
export type DepartmentSection = JammuAndKashmirDepartmentSection;

export const jammuAndKashmirDepartments: JammuAndKashmirDepartmentSection[] = [
  {
    category: 'RTI Tamil Nadu General Administration Department',
    items: [
      'RTI Tamil Nadu General Administration Department',
      'RTI Tamil Nadu Police Department',
      'RTI Tamil Nadu Revenue & Disaster Management Department',
      'RTI Tamil Nadu Election Department',
    ]},
  {
    category: 'RTI Tamil Nadu Finance Department',
    items: [
      'RTI Tamil Nadu Finance Department',
      'RTI Tamil Nadu Planning, Development & Special Initiatives Department',
      'RTI Tamil Nadu Revenue & Disaster Management Department',
    ]},
  {
    category: 'RTI Tamil Nadu Education & Skill Development',
    items: [
      'RTI Tamil Nadu School Education Department',
      'RTI Tamil Nadu Higher Education Department',
      'RTI Tamil Nadu Technical Education Department',
      'RTI Tamil Nadu Labour Welfare & Skill Development Department',
      'RTI Tamil Nadu Youth Welfare & Sports Development Department',
    ]},
  {
    category: 'RTI Tamil Nadu Health & Medical Services',
    items: [
      'RTI Tamil Nadu Health & Family Welfare Department',
    ]},
  {
    category: 'RTI Tamil Nadu Infrastructure & Development',
    items: [
      'RTI Tamil Nadu Public Works Department',
      'RTI Tamil Nadu Housing & Urban Development Department',
      'RTI Tamil Nadu Transport Department',
      'RTI Tamil Nadu Rural Development & Panchayat Raj Department',
    ]},
  {
    category: 'RTI Tamil Nadu Agriculture & Rural Economy',
    items: [
      'RTI Tamil Nadu Agriculture & Farmers Welfare Department',
      'RTI Tamil Nadu Animal Husbandry, Dairying & Fisheries Department',
    ]},
  {
    category: 'RTI Tamil Nadu Environment & Forest',
    items: [
      'RTI Tamil Nadu Forest & Environment Department',
    ]},
  {
    category: 'RTI Tamil Nadu Social Welfare & Employment',
    items: [
      'RTI Tamil Nadu Social Welfare & Nutritious Meal Programme Department',
      'RTI Tamil Nadu Backward Classes, Most Backward Classes & Minorities Welfare Department',
    ]},
  {
    category: 'RTI Tamil Nadu Information Technology & Culture',
    items: [
      'RTI Tamil Nadu Information Technology Department',
      'RTI Tamil Nadu Information & Public Relations Department',
    ]}];

// Export for Rajasthan (using Tamil Nadu structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

