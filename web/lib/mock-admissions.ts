/**
 * Admission application lifecycle (university-portal style):
 * submitted → review → test-approved → admit-issued → test-taken
 * → selected → voucher-issued → enrolled   (or rejected at review)
 */
export type ApplicationStatus =
  | "submitted"
  | "review"
  | "test-approved"
  | "admit-issued"
  | "test-taken"
  | "selected"
  | "voucher-issued"
  | "enrolled"
  | "rejected";

export interface AdmissionApplication {
  id: string;
  appNo: string;
  name: string;
  fatherName: string;
  bForm: string;
  phone: string;
  program: string;
  prevSchool: string;
  prevMarks: number; // % in last exam
  appliedOn: string;
  status: ApplicationStatus;
  testScore?: number; // out of 100
  rollNo?: string; // assigned on enrollment
}

export const statusMeta: Record<
  ApplicationStatus,
  { label: string; variant: "secondary" | "info" | "warning" | "success" | "danger" | "default" }
> = {
  submitted: { label: "Submitted", variant: "secondary" },
  review: { label: "Under Review", variant: "info" },
  "test-approved": { label: "Approved for Test", variant: "default" },
  "admit-issued": { label: "Admit Card Issued", variant: "info" },
  "test-taken": { label: "Test Taken", variant: "warning" },
  selected: { label: "Selected", variant: "success" },
  "voucher-issued": { label: "Fee Voucher Issued", variant: "warning" },
  enrolled: { label: "Enrolled", variant: "success" },
  rejected: { label: "Rejected", variant: "danger" },
};

export const applications: AdmissionApplication[] = [
  { id: "ap1", appNo: "APP-26-0001", name: "Areeba Siddiqui", fatherName: "Kamran Siddiqui", bForm: "42101-1234567-1", phone: "+92 300 1112233", program: "FSc Pre-Medical (Year 1)", prevSchool: "City Grammar School", prevMarks: 91, appliedOn: "02 Jun 2026", status: "enrolled", testScore: 88, rollNo: "FCM-26-101" },
  { id: "ap2", appNo: "APP-26-0002", name: "Muhammad Taha", fatherName: "Imran Ahmed", bForm: "42101-2234567-3", phone: "+92 301 2223344", program: "Grade 9", prevSchool: "Beacon Light Academy", prevMarks: 84, appliedOn: "03 Jun 2026", status: "voucher-issued", testScore: 81 },
  { id: "ap3", appNo: "APP-26-0003", name: "Fatima Zahra", fatherName: "Syed Ali Raza", bForm: "42101-3234567-5", phone: "+92 302 3334455", program: "FSc Pre-Medical (Year 1)", prevSchool: "Habib Public School", prevMarks: 89, appliedOn: "04 Jun 2026", status: "selected", testScore: 86 },
  { id: "ap4", appNo: "APP-26-0004", name: "Hassan Jamal", fatherName: "Jamal Khan", bForm: "42101-4234567-7", phone: "+92 303 4445566", program: "Grade 10", prevSchool: "Karachi Public School", prevMarks: 78, appliedOn: "05 Jun 2026", status: "admit-issued", testScore: undefined },
  { id: "ap5", appNo: "APP-26-0005", name: "Zainab Mirza", fatherName: "Adnan Mirza", bForm: "42101-5234567-9", phone: "+92 304 5556677", program: "FSc Pre-Engineering (Year 1)", prevSchool: "St. Patrick's High", prevMarks: 87, appliedOn: "05 Jun 2026", status: "test-taken", testScore: 79 },
  { id: "ap6", appNo: "APP-26-0006", name: "Abdullah Farooq", fatherName: "Farooq Aziz", bForm: "42101-6234567-2", phone: "+92 305 6667788", program: "Grade 8", prevSchool: "The Educators", prevMarks: 72, appliedOn: "06 Jun 2026", status: "test-approved" },
  { id: "ap7", appNo: "APP-26-0007", name: "Mahnoor Khalid", fatherName: "Khalid Mehmood", bForm: "42101-7234567-4", phone: "+92 306 7778899", program: "Grade 9", prevSchool: "Generation's School", prevMarks: 93, appliedOn: "07 Jun 2026", status: "review" },
  { id: "ap8", appNo: "APP-26-0008", name: "Ibrahim Shaikh", fatherName: "Naveed Shaikh", bForm: "42101-8234567-6", phone: "+92 307 8889900", program: "FSc Pre-Medical (Year 1)", prevSchool: "DA Model High School", prevMarks: 68, appliedOn: "08 Jun 2026", status: "review" },
  { id: "ap9", appNo: "APP-26-0009", name: "Emaan Qureshi", fatherName: "Salman Qureshi", bForm: "42101-9234567-8", phone: "+92 308 9990011", program: "Grade 10", prevSchool: "Bahria College", prevMarks: 81, appliedOn: "09 Jun 2026", status: "submitted" },
  { id: "ap10", appNo: "APP-26-0010", name: "Rayyan Ahmed", fatherName: "Shakeel Ahmed", bForm: "42101-1034567-1", phone: "+92 309 1112233", program: "Grade 8", prevSchool: "Foundation Public School", prevMarks: 59, appliedOn: "10 Jun 2026", status: "rejected" },
  { id: "ap11", appNo: "APP-26-0011", name: "Hoorain Fatima", fatherName: "Asif Iqbal", bForm: "42101-1134567-3", phone: "+92 310 2223344", program: "FSc Pre-Engineering (Year 1)", prevSchool: "Cadet College Petaro", prevMarks: 90, appliedOn: "10 Jun 2026", status: "test-taken", testScore: 92 },
  { id: "ap12", appNo: "APP-26-0012", name: "Shayan Malik", fatherName: "Tariq Malik", bForm: "42101-1234567-5", phone: "+92 311 3334455", program: "Grade 9", prevSchool: "Happy Home School", prevMarks: 75, appliedOn: "11 Jun 2026", status: "submitted" },
];

/** Merit score = 70% entry test + 30% previous academic record. */
export function meritScore(app: AdmissionApplication): number {
  if (app.testScore == null) return 0;
  return Math.round(app.testScore * 0.7 + app.prevMarks * 0.3);
}

export function getApplication(appNo: string): AdmissionApplication | undefined {
  return applications.find(
    (a) => a.appNo.toLowerCase() === appNo.trim().toLowerCase()
  );
}

/** Where a status sits on the public tracking stepper (0–4). */
export function statusStep(status: ApplicationStatus): number {
  switch (status) {
    case "submitted":
    case "review":
      return 0;
    case "test-approved":
    case "admit-issued":
      return 1;
    case "test-taken":
      return 2;
    case "selected":
    case "voucher-issued":
      return 3;
    case "enrolled":
      return 4;
    case "rejected":
      return 0;
  }
}
