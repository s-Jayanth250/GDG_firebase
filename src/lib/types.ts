export interface Certificate {
  certificateId: string;
  studentName: string;
  rollNumber: string;
  course: string;
  universityName: string;
  grade: string;
  yearOfPassing: number;
  issueDate: string;
  status: 'Valid' | 'Revoked';
}
