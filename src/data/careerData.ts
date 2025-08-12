// src/data/careerData.ts

export type RIASECKey = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface CareerMatch {
  title: string;
  description: string;
  riasecCode: string;
  academicSubjects: string[];
  careers: string[];
  workEnvironments: string[];
  skills: string[];
}

/**
 * Single‑letter career profiles (from Scribd RIASEC PDF) 
 */
export const careerMatches: Record<RIASECKey, CareerMatch> = {
  R: {
    title: 'Realistic (Doers)',
    description: 'You enjoy practical, hands‑on activities and tangible results.',
    riasecCode: 'R',
    academicSubjects: ['Mechanical Engineering', 'Agriculture', 'Kinesiology'],
    careers: [
      'Aircraft Mechanic',
      'Automotive Engineer',
      'Baker/Chef',
      'Dental Assistant',
      'Engineer',
      'Electrician',
      'Jeweler',
      'Optician',
      'Painter',
      'Practical Nurse',
    ],
    workEnvironments: ['Workshops', 'Construction Sites', 'Outdoor Settings'],
    skills: ['Mechanical aptitude', 'Physical coordination', 'Technical problem solving'],
  },
  I: {
    title: 'Investigative (Thinkers)',
    description: 'You enjoy analyzing complex problems and exploring theories.',
    riasecCode: 'I',
    academicSubjects: ['Biology', 'Chemistry', 'Physics', 'Mathematics'],
    careers: [
      'Archeologist',
      'Biologist',
      'Chemist',
      'Dentist',
      'Geologist',
      'Horticulturist',
      'Meteorologist',
      'Pharmacist',
      'Physician',
      'Software Engineer',
    ],
    workEnvironments: ['Research Labs', 'Universities', 'Clinical Settings'],
    skills: ['Analytical reasoning', 'Critical thinking', 'Research methods'],
  },
  A: {
    title: 'Artistic (Creators)',
    description: 'You value creativity, self‑expression, and open‑ended tasks.',
    riasecCode: 'A',
    academicSubjects: ['Fine Arts', 'Graphic Design', 'Creative Writing'],
    careers: [
      'Actor/Actress',
      'Advertising Art Director',
      'Dancer',
      'Copywriter',
      'Drama Teacher',
      'Graphic Designer',
      'Museum Director',
      'Architect',
      'Photographer',
      'Reporter',
    ],
    workEnvironments: ['Studios', 'Theaters', 'Media Agencies'],
    skills: ['Creative thinking', 'Visual communication', 'Original expression'],
  },
  S: {
    title: 'Social (Helpers)',
    description: 'You enjoy teaching, counseling, and helping others.',
    riasecCode: 'S',
    academicSubjects: ['Education', 'Social Work', 'Counseling'],
    careers: [
      'Chaplain/Minister',
      'City Manager/Public Administrator',
      'Professor',
      'Cruise Director',
      'High School Teacher',
      'Librarian',
      'Detective',
      'Physical Therapist',
      'Social Worker',
      'School Counselor',
    ],
    workEnvironments: ['Schools', 'Hospitals', 'Community Centers'],
    skills: ['Empathy', 'Communication', 'Collaboration'],
  },
  E: {
    title: 'Enterprising (Persuaders)',
    description: 'You like leadership, persuasion, and goal‑oriented tasks.',
    riasecCode: 'E',
    academicSubjects: ['Business', 'Marketing', 'Economics'],
    careers: [
      'Auto Sales Rep',
      'Buyer',
      'Credit Manager',
      'Business Owner',
      'Flight Attendant',
      'Hotel Manager',
      'Insurance Agent',
      'Lobbyist',
      'Real Estate Agent',
      'Stockbroker',
    ],
    workEnvironments: ['Corporate Offices', 'Sales Floors', 'Event Venues'],
    skills: ['Leadership', 'Persuasion', 'Goal orientation'],
  },
  C: {
    title: 'Conventional (Organizers)',
    description: 'You prefer structure, data management, and rule‑following.',
    riasecCode: 'C',
    academicSubjects: ['Accounting', 'Finance', 'Information Management'],
    careers: [
      'Accountant',
      'Bank Teller',
      'Building Inspector',
      'Cashier',
      'Computer Operator',
      'Legal Secretary',
      'Typist',
      'Librarian',
      'Auditor',
    ],
    workEnvironments: ['Offices', 'Financial Institutions', 'Libraries'],
    skills: ['Organization', 'Detail orientation', 'Data management'],
  },
};

/**
 * Adjacent two‑letter RIASEC combinations
 */
export const combinationCodes: Record<string, CareerMatch> = {
  RI: {
    title: 'Realistic‑Investigative',
    description: 'You combine hands‑on problem solving with analytical reasoning.',
    riasecCode: 'RI',
    academicSubjects: ['Mechanical Engineering', 'Physics', 'Robotics'],
    careers: ['Mechanical Engineer', 'Research Technician', 'Automation Specialist'],
    workEnvironments: ['Labs', 'Engineering Workshops'],
    skills: ['Technical analysis', 'Problem solving', 'Research methods'],
  },
  IR: {
    title: 'Investigative‑Realistic',
    description: 'You apply scientific inquiry to practical, real‑world tasks.',
    riasecCode: 'IR',
    academicSubjects: ['Materials Science', 'Environmental Engineering'],
    careers: ['Environmental Engineer', 'Lab Technician'],
    workEnvironments: ['Field Sites', 'Research Labs'],
    skills: ['Experimental design', 'Field work'],
  },
  IA: {
    title: 'Investigative‑Artistic',
    description: 'You blend analytical thinking with creative expression.',
    riasecCode: 'IA',
    academicSubjects: ['Computer Science', 'Graphic Design'],
    careers: ['UI/UX Designer', 'Technical Writer'],
    workEnvironments: ['Design Studios', 'Tech Firms'],
    skills: ['Creative problem solving', 'Technical communication'],
  },
  AI: {
    title: 'Artistic‑Investigative',
    description: 'You use creativity to explore and explain complex ideas.',
    riasecCode: 'AI',
    academicSubjects: ['Multimedia Arts', 'Science Communication'],
    careers: ['Science Illustrator', 'Educational Content Creator'],
    workEnvironments: ['Media Agencies', 'Museums'],
    skills: ['Visual storytelling', 'Analytical writing'],
  },
  AS: {
    title: 'Artistic‑Social',
    description: 'You express creativity in service of others.',
    riasecCode: 'AS',
    academicSubjects: ['Art Therapy', 'Performing Arts'],
    careers: ['Art Therapist', 'Drama Instructor'],
    workEnvironments: ['Hospitals', 'Community Theatres'],
    skills: ['Empathy', 'Creative facilitation'],
  },
  SA: {
    title: 'Social‑Artistic',
    description: 'You help others through creative expression.',
    riasecCode: 'SA',
    academicSubjects: ['Music Education', 'Creative Counseling'],
    careers: ['Music Therapist', 'Community Arts Coordinator'],
    workEnvironments: ['Schools', 'Community Centers'],
    skills: ['Instructional design', 'Creative empathy'],
  },
  SE: {
    title: 'Social‑Enterprising',
    description: 'You lead and motivate others through supportive action.',
    riasecCode: 'SE',
    academicSubjects: ['Business Management', 'Human Resources'],
    careers: ['HR Manager', 'Nonprofit Director'],
    workEnvironments: ['Corporate Offices', 'NGOs'],
    skills: ['Leadership', 'Conflict resolution'],
  },
  ES: {
    title: 'Enterprising‑Social',
    description: 'You persuade and inspire people toward common goals.',
    riasecCode: 'ES',
    academicSubjects: ['Marketing', 'Organizational Psychology'],
    careers: ['Sales Director', 'Community Outreach Coordinator'],
    workEnvironments: ['Event Venues', 'Call Centers'],
    skills: ['Public speaking', 'Relationship building'],
  },
  EC: {
    title: 'Enterprising‑Conventional',
    description: 'You organize and lead projects within structured environments.',
    riasecCode: 'EC',
    academicSubjects: ['Business Administration', 'Project Management'],
    careers: ['Project Manager', 'Operations Analyst'],
    workEnvironments: ['Corporate Offices'],
    skills: ['Strategic planning', 'Data‑driven decision making'],
  },
  CE: {
    title: 'Conventional‑Enterprising',
    description: 'You use structure and data to support leadership goals.',
    riasecCode: 'CE',
    academicSubjects: ['Finance', 'Business Analytics'],
    careers: ['Financial Analyst', 'Office Manager'],
    workEnvironments: ['Banks', 'Corporate Offices'],
    skills: ['Data organization', 'Budgeting'],
  },
  CR: {
    title: 'Conventional‑Realistic',
    description: 'You excel in structured, practical tasks with clear protocols.',
    riasecCode: 'CR',
    academicSubjects: ['Accounting', 'Logistics'],
    careers: ['Logistics Coordinator', 'Quality Assurance Technician'],
    workEnvironments: ['Warehouses', 'Manufacturing Plants'],
    skills: ['Process optimization', 'Detail orientation'],
  },
  RC: {
    title: 'Realistic‑Conventional',
    description: 'You apply hands‑on skills within organized, rule‑based systems.',
    riasecCode: 'RC',
    academicSubjects: ['Industrial Technology', 'Information Systems'],
    careers: ['Industrial Technician', 'IT Support Specialist'],
    workEnvironments: ['Factories', 'IT Departments'],
    skills: ['Technical troubleshooting', 'Systematization'],
  },
};

