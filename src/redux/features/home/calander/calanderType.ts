export interface TutorCalendarParams {
  month?: number;
  year?: number;
  timezone?: string;
}

export interface TutorAvailability {
  id: string;
  profileId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}

export interface TutorCalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  type: string;
}

export interface TutorCalendarData {
  month: string;
  year: number;
  monthNumber: number;
  timezone: string;

  events: TutorCalendarEvent[];

  availability: TutorAvailability[];
}

export interface TutorCalendarResponse {
  success: boolean;
  data: TutorCalendarData;
}

// // src/redux/features/home/calander/calanderType.ts

// export interface TutorCalendarParams {
//   month: number;
//   year: number;
//   timezone: string;
// }

// export interface TutorAvailability {
//   id: string;
//   profileId: string;
//   dayOfWeek: string; // e.g. "MONDAY"
//   startTime: string; // e.g. "04:00"
//   endTime: string; // e.g. "17:00"
//   timezone: string;
//   createdAt: string;
//   updatedAt: string;
// }

// export interface TutorCalendarEvent {
//   id: string;
//   title: string;
//   startTime: string; // ISO Date String
//   endTime: string; // ISO Date String
//   type: string; // e.g. "PRIVATE" | "GROUP"
//   [key: string]: any;
// }

// export interface TutorCalendarData {
//   month: string; // e.g. "2026-05"
//   year: number;
//   monthNumber: number;
//   timezone: string;
//   events: TutorCalendarEvent[];
//   availability: TutorAvailability[];
// }

// export interface TutorCalendarResponse {
//   success: boolean;
//   data: TutorCalendarData;
// }
