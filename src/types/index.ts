export type CourseTrack =
  | "RTL & Digital Design"
  | "Physical Design & STA"
  | "Verification & UVM"
  | "Analog & Mixed-Signal"
  | "Fab & Packaging"
  | "Embedded & RISC-V";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface VideoLesson {
  id: string;
  courseId: string;
  moduleTitle: string;
  title: string;
  duration: string;
  topicTag: string;
  videoUrl?: string;
  fileName?: string;
  uploadedAt: string;
  summary: string;
  isPreview?: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  track: CourseTrack;
  level: CourseLevel;
  priceInr: number;
  originalPriceInr: number;
  instructorName: string;
  instructorRole: string;
  instructorAvatar: string;
  thumbnail: string;
  score: number; // e.g. 4.9 (displayed as 4.9 / 5.0 without any star icon)
  enrolledCount: number;
  totalHours: string;
  nodeFocus: string; // e.g. "7nm / 5nm FinFET"
  updatedAt: string;
  outcomes: string[];
  toolsCovered: string[];
  featured?: boolean;
}

export type InterviewStatus = "Scheduled" | "In Progress" | "Completed";
export type InterviewVerdict = "Pending" | "Recommended" | "Next Round" | "Needs Practice";

export interface StudentInterview {
  id: string;
  studentName: string;
  studentEmail: string;
  college: string;
  graduationYear: string;
  targetRole: string;
  track: CourseTrack;
  scheduledDate: string;
  scheduledTime: string;
  interviewerName: string;
  status: InterviewStatus;
  verdict: InterviewVerdict;
  avatar: string;
  scores: {
    technicalDepth: number; // 1-10
    rtlAndCircuitClarity: number; // 1-10
    problemSolving: number; // 1-10
    communication: number; // 1-10
  };
  notes: string;
  resumeSummary: string;
  questionsAsked: string[];
}

export interface IndustryTrend {
  id: string;
  category: "Foundry & Fab" | "India Semiconductor Mission" | "AI Silicon & HBM" | "EDA & Packaging" | "Careers & Hiring";
  title: string;
  summary: string;
  body: string[];
  publishedDate: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  featured?: boolean;
}
