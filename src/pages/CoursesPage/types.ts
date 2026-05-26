export interface Course {
  id: string;
  title: string;
  category: "Programming" | "Mathematics";
  instructor: string;
  rating: number;
  starts: string;
  startDate: string;
  duration: string;
  durationWeeks: number;
  enrolled: number;
  capacity: number;
  price: number;
  timeSlot?: string;
  durationMin?: string;
  schedule?: string;
  language?: string;
  features?: string[];
  imageUrl?: string;
}

export type SubjectFilter = "All" | "Programming" | "Languages" | "Mathematics" | "Music" | "Science" | "Business" | "Design" | "Writing";
export type SortOption = "starting-soon" | "this-week" | "this-month" | "all-upcoming";
