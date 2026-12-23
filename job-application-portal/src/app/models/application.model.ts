
export interface Skill {
  skillName: string;
  proficiency: string;
}

export interface Project {
  projectTitle: string;
  technologiesUsed: string;
  projectDescription: string;
  githubUrl: string;
}

export interface PersonalInformation {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  collegeName: string;
  graduationYear: number | null;
  percentage: number | null;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: string;
  yearsOfExperience: number | null;
  previousCompany: string;
  expectedSalary: number | null;
  preferredLocation: string;
  noticePeriod: string;
}

export interface AccountInformation {
  username: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export interface ApplicationData {
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  accountInformation: AccountInformation;
  skills: Skill[];
  projects: Project[];
}

export interface StoredApplication {
  id: number;
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  skills: Skill[];
  projects: Project[];
}
