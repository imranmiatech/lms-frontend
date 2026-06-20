export interface TeacherOrStudent {
  id: string;
  name: string;
  email: string;
}

export interface BookingCourse {
  id: string;
  title: string;
}

export interface BookingDateTime {
  date: string;
  dateLabel: string;
  time: string | null;
  timeLabel: string | null;
  timeZone: string | null;
  durationMinutes: number | null;
}

export interface Booking {
  bookingId: string;
  bookingCode: string;
  course: BookingCourse | null;
  teacher: TeacherOrStudent;
  student: TeacherOrStudent;
  type: "PRIVATE" | "GROUP";
  typeLabel: string;
  dateTime: BookingDateTime;
  status: string;
  statusLabel: string;
  amount: number;
  amountLabel: string;
}

export interface BookingFilters {
  search: string | null;
  type: string;
  status: string;
}

export interface BookingMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  from: number;
  to: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  showingLabel: string;
}

export interface BookingManagementData {
  title: string;
  subtitle: string;
  bookings: Booking[];
  filters: BookingFilters;
  meta: BookingMeta;
}

export interface BookingManagementResponse {
  success: boolean;
  data: BookingManagementData;
}

export interface BookingQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
  status?: string;
}
