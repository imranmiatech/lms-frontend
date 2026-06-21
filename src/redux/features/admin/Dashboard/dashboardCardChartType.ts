export interface CardDetail {
  amount?: number;
  count?: number;
  changePercentage?: number;
  changeThisMonth?: number;
}

export interface CardItem {
  key: string;
  label: string;
  value: number;
  valueType: "currency" | "number";
}

export interface DashboardCards {
  totalRevenue?: CardDetail;
  totalUser?: CardDetail;
  activeStudents?: CardDetail;
  activeTeacher?: CardDetail;
  pendingTeacher?: CardDetail;
  activeCourses?: CardDetail;
  pendingPayouts?: CardDetail;
  activeGroup?: CardDetail;
  items: CardItem[];
}

export interface MonthlyRevenueData {
  month: string;
  revenue: number;
}

export interface RevenueOverview {
  period: string;
  total: number;
  data: MonthlyRevenueData[];
}

export interface MonthlyUserJoiningData {
  month: string;
  teacher: number;
  student: number;
}

export interface UserJoining {
  period: string;
  data: MonthlyUserJoiningData[];
}

export interface DashboardHomeData {
  title: string;
  subtitle: string;
  cards: DashboardCards;
  revenueOverview: RevenueOverview;
  userJoining: UserJoining;
}

export interface DashboardHomeResponse {
  success: boolean;
  data: DashboardHomeData;
}

export interface DashboardCardsResponse {
  success: boolean;
  data: DashboardCards;
}
