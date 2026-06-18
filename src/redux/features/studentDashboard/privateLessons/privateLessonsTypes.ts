export interface StudentPrivateLesson {
  id: string;
  paymentId: string;
  student: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  };
  tutor: {
    id: string;
    name: string;
    email: string;
    image: string | null;
  };
  dateTime: {
    startsAt: string;
    endsAt: string;
    date: string;
    time: string;
  };
  duration: {
    minutes: number;
    label: string;
    sessionCount: number;
  };
  amount: number;
  currency: string;
  status: "upcoming" | "completed" | "cancelled" | "live";
  paymentStatus: string;
  payoutStatus: string;
  canJoin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GetStudentPrivateLessonsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: "all" | "upcoming" | "completed" | "cancelled" | "live";
}

export interface GetStudentPrivateLessonsResponse {
  success: boolean;
  data: StudentPrivateLesson[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    from: number;
    to: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
    filters: {
      status: string;
      search: string | null;
    };
  };
}
