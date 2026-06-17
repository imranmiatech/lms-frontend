export interface EnrolledStudent {
  id: string;
  name: string;
  email: string;
  image: string;
  enrolledDate: string;
  enrolledTime: string;
}

export interface GroupClassItem {
  id: string;
  courseName: string;
  courseImage: string;
  courseDescription: string;
  teacherName: string;
  teacherEmail: string;
  teacherImage: string;
  teacherBio: string;
  category: string;
  studentCount: number;
  revenue: number;
  status: "Active" | "Completed";
  enrolledStudents: EnrolledStudent[];
}

export const initialGroupClasses: GroupClassItem[] = [
  {
    id: "1",
    courseName: "Web Development Bootcamp",
    courseImage: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=300",
    courseDescription: "A comprehensive, project-driven bootcamp covering the full web development stack. You'll build real-world applications from scratch — from HTML/CSS foundations to React and Node.js backends.",
    teacherName: "David Don",
    teacherEmail: "david.don@example.com",
    teacherImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    teacherBio: "Passionate about making complex concepts simple. 8 years of teaching experience.",
    category: "Programming",
    studentCount: 12,
    revenue: 2630,
    status: "Active",
    enrolledStudents: [
      {
        id: "s1",
        name: "Albert Flores",
        email: "georgia.young@example.com",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100",
        enrolledDate: "May 20, 2026",
        enrolledTime: "10:41 pm",
      },
      {
        id: "s2",
        name: "Jacob Jones",
        email: "nathan.roberts@example.com",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        enrolledDate: "Jun 1, 2026",
        enrolledTime: "05:49 pm",
      },
      {
        id: "s3",
        name: "Floyd Miles",
        email: "debra.holt@example.com",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
        enrolledDate: "Jan 19, 2026",
        enrolledTime: "11:23 pm",
      },
      {
        id: "s4",
        name: "Robert Fox",
        email: "sara.cruz@example.com",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100",
        enrolledDate: "Jan 19, 2026",
        enrolledTime: "06:41 pm",
      },
      {
        id: "s5",
        name: "Darlene Robertson",
        email: "michelle.rivera@example.com",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        enrolledDate: "Jan 24, 2026",
        enrolledTime: "07:40 am",
      },
      {
        id: "s6",
        name: "Leslie Alexander",
        email: "alma.lawson@example.com",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        enrolledDate: "Jan 24, 2026",
        enrolledTime: "11:49 pm",
      },
      {
        id: "s7",
        name: "Savannah Nguyen",
        email: "michael.mitc@example.com",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
        enrolledDate: "Jan 19, 2026",
        enrolledTime: "05:51 am",
      },
      {
        id: "s8",
        name: "Courtney Henry",
        email: "courtney.henry@example.com",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        enrolledDate: "Feb 1, 2026",
        enrolledTime: "02:15 pm",
      },
      {
        id: "s9",
        name: "Kristin Watson",
        email: "kristin.watson@example.com",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
        enrolledDate: "Feb 12, 2026",
        enrolledTime: "09:30 am",
      },
      {
        id: "s10",
        name: "Eleanor Pena",
        email: "eleanor.pena@example.com",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
        enrolledDate: "Mar 10, 2026",
        enrolledTime: "04:20 pm",
      },
      {
        id: "s11",
        name: "Wade Warren",
        email: "wade.warren@example.com",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        enrolledDate: "Apr 2, 2026",
        enrolledTime: "11:10 am",
      },
      {
        id: "s12",
        name: "Jane Cooper",
        email: "jane.cooper@example.com",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
        enrolledDate: "Mar 12, 2026",
        enrolledTime: "01:15 pm",
      },
    ],
  },
  {
    id: "2",
    courseName: "Advanced Mathematics",
    courseImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300",
    courseDescription: "Dive deep into calculus, linear algebra, and complex numbers. Ideal for engineering and science students seeking a strong mathematical foundation.",
    teacherName: "Albert Flores",
    teacherEmail: "georgia.young@example.com",
    teacherImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    teacherBio: "Mathematics researcher and professor with over 10 publications in math education.",
    category: "Music",
    studentCount: 40,
    revenue: 2364,
    status: "Active",
    enrolledStudents: [],
  },
  {
    id: "3",
    courseName: "English Literature Masterclass",
    courseImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300",
    courseDescription: "Explore classic and contemporary literature, analyze themes, styles, and narrative elements to develop critical reading and writing skills.",
    teacherName: "Jacob Jones",
    teacherEmail: "nathan.roberts@example.com",
    teacherImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
    teacherBio: "Published novelist and editor with a passion for creative writing and structural analysis.",
    category: "Mathematics",
    studentCount: 23,
    revenue: 2364,
    status: "Active",
    enrolledStudents: [],
  },
  {
    id: "4",
    courseName: "Computer Science Basics",
    courseImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300",
    courseDescription: "Introduction to algorithmic thinking, data structures, and foundational programming logic using visual tools and basic languages.",
    teacherName: "Floyd Miles",
    teacherEmail: "debra.holt@example.com",
    teacherImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    teacherBio: "Software architect with a decade of enterprise coding and educational instruction.",
    category: "Dance",
    studentCount: 43,
    revenue: 3600,
    status: "Active",
    enrolledStudents: [],
  },
  {
    id: "5",
    courseName: "Physics Fundamentals",
    courseImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300",
    courseDescription: "Understand the laws governing our universe. Covers kinematics, dynamics, thermodynamics, and electromagnetism with hands-on labs.",
    teacherName: "Robert Fox",
    teacherEmail: "sara.cruz@example.com",
    teacherImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    teacherBio: "Former aerospace engineer now teaching physics and astronomy to high school and college students.",
    category: "Resource Program",
    studentCount: 42,
    revenue: 2364,
    status: "Completed",
    enrolledStudents: [],
  },
];

// Dynamically generate default enrolled students for other mock classes so they don't look empty
initialGroupClasses.forEach((cls) => {
  if (cls.id !== "1" || cls.enrolledStudents.length === 0) {
    const defaultEnrollments: EnrolledStudent[] = [
      {
        id: `${cls.id}-s1`,
        name: "Albert Flores",
        email: "georgia.young@example.com",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100",
        enrolledDate: "May 20, 2026",
        enrolledTime: "10:41 pm",
      },
      {
        id: `${cls.id}-s2`,
        name: "Jacob Jones",
        email: "nathan.roberts@example.com",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        enrolledDate: "Jun 1, 2026",
        enrolledTime: "05:49 pm",
      },
      {
        id: `${cls.id}-s3`,
        name: "Floyd Miles",
        email: "debra.holt@example.com",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
        enrolledDate: "Jan 19, 2026",
        enrolledTime: "11:23 pm",
      },
      {
        id: `${cls.id}-s4`,
        name: "Robert Fox",
        email: "sara.cruz@example.com",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100",
        enrolledDate: "Jan 19, 2026",
        enrolledTime: "06:41 pm",
      },
      {
        id: `${cls.id}-s5`,
        name: "Darlene Robertson",
        email: "michelle.rivera@example.com",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        enrolledDate: "Jan 24, 2026",
        enrolledTime: "07:40 am",
      },
      {
        id: `${cls.id}-s6`,
        name: "Leslie Alexander",
        email: "alma.lawson@example.com",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        enrolledDate: "Jan 24, 2026",
        enrolledTime: "11:49 pm",
      },
      {
        id: `${cls.id}-s7`,
        name: "Savannah Nguyen",
        email: "michael.mitc@example.com",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
        enrolledDate: "Jan 19, 2026",
        enrolledTime: "05:51 am",
      },
    ];

    cls.enrolledStudents = defaultEnrollments;
    cls.studentCount = defaultEnrollments.length;
    cls.revenue = defaultEnrollments.length * 219;
  }
});
