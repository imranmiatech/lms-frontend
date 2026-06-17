// ─── Shared Enums ────────────────────────────────────────────────────────────

export type DayOfWeek =
    | "MONDAY"
    | "TUESDAY"
    | "WEDNESDAY"
    | "THURSDAY"
    | "FRIDAY"
    | "SATURDAY"
    | "SUNDAY";

export type EventType = "private" | "group";

// ─── Calendar Event (from GET /calendar/tutor) ───────────────────────────────

export interface CalendarEvent {
    id: string;
    title: string;
    type: EventType;
    startTime: string; // ISO datetime string
    endTime: string;   // ISO datetime string
    date: string;      // "YYYY-MM-DD"
}

// ─── Availability (from GET /calendar/tutor & PATCH /calendar/availability) ──

export interface AvailabilitySlot {
    id: string;
    profileId: string;
    dayOfWeek: DayOfWeek;
    startTime: string; // "HH:mm"
    endTime: string;   // "HH:mm"
    timezone: string;
    createdAt: string;
    updatedAt: string;
}

// ─── GET /calendar/tutor ─────────────────────────────────────────────────────

export interface TutorCalendarData {
    month: string;       // "YYYY-MM"
    year: number;
    monthNumber: number;
    timezone: string;
    events: CalendarEvent[];
    availability: AvailabilitySlot[];
}

export interface TutorCalendarResponse {
    success: boolean;
    data: TutorCalendarData;
}

export interface TutorCalendarQueryParams {
    month: number;
    year: number;
    timezone: string;
}

// ─── PATCH /calendar/availability ────────────────────────────────────────────

export interface AvailabilityInput {
    dayOfWeek: DayOfWeek;
    startTime: string; // "HH:mm"
    endTime: string;   // "HH:mm"
    timezone: string;
}

export interface UpdateAvailabilityRequest {
    availability: AvailabilityInput[];
}

export interface UpdateAvailabilityResponse {
    success: boolean;
    message: string;
    data: AvailabilitySlot[];
}