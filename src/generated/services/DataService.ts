import type { ICourse, IBooking } from "../../types";

// Mock courses styled after the RSAF M365 Training Bookings page
const COURSES: ICourse[] = [
  {
    id: "c001",
    title: "RSAF M365 Foundation Bootcamp (15 - 16 Jul 2026)",
    description:
      "Keen to learn how to enhance your work productivity through effective use of M365 Modern Workplace Tools? You can learn more about the M365 Productivity Suite and master advanced tools such as Bookings, Walkie-Talkie, Shifts, Approvals, Planner and Loop. Register using your full M365 display name and M365 full email.",
    shortDescription: "M365 Productivity Suite — Bookings, Shifts, Approvals, Planner & Loop.",
    staffGroup: ["STAFF A (MINDEF)", "STAFF B (MINDEF)"],
    date: "2026-07-15",
    duration: "2 days",
    cost: "Free",
    category: "Technology",
    location: "RSAF Training Centre",
    availableSlots: 20,
    totalSlots: 30,
  },
  {
    id: "c002",
    title: "RSAF Power Platform Intermediate (22 - 24 Jul 2026)",
    description:
      "Build custom business applications with Power Apps, automate workflows with Power Automate, and create dashboards with Power BI. This intermediate course assumes basic M365 knowledge. Register using your full M365 display name and M365 full email.",
    shortDescription: "Power Apps, Power Automate & Power BI for intermediate users.",
    staffGroup: ["STAFF B (MINDEF)"],
    date: "2026-07-22",
    duration: "3 days",
    cost: "Free",
    category: "Technology",
    location: "Online (Teams)",
    availableSlots: 15,
    totalSlots: 25,
  },
  {
    id: "c003",
    title: "Cybersecurity Awareness for Personnel (5 Aug 2026)",
    description:
      "Essential cybersecurity practices for all RSAF personnel. Covers phishing recognition, secure communications, incident response, and data classification policies.",
    shortDescription: "Cyber threats, phishing & incident response for all personnel.",
    staffGroup: ["WONG MEI LING (MINDEF)"],
    date: "2026-08-05",
    duration: "Half day",
    cost: "Free",
    category: "Security",
    location: "Online (Teams)",
    availableSlots: 50,
    totalSlots: 100,
  },
  {
    id: "c004",
    title: "Leadership Fundamentals for NCOs (12 - 13 Aug 2026)",
    description:
      "Core leadership competencies for Non-Commissioned Officers. Communication, delegation, performance management, and mission command principles in the SAF context.",
    shortDescription: "Leadership skills for NCOs — communication & mission command.",
    staffGroup: ["COL LIM WEI HONG (MINDEF)"],
    date: "2026-08-12",
    duration: "2 days",
    cost: "Free",
    category: "Leadership",
    location: "Changi Air Base",
    availableSlots: 25,
    totalSlots: 30,
  },
];

const BOOKINGS: IBooking[] = [];

export class CoursesService {
  static async getAll(): Promise<ICourse[]> {
    return [...COURSES];
  }
  static async get(id: string): Promise<ICourse | undefined> {
    return COURSES.find((c) => c.id === id);
  }
}

export class BookingsService {
  static async create(record: Omit<IBooking, "id">): Promise<IBooking> {
    const booking: IBooking = { ...record, id: `b${Date.now()}` };
    BOOKINGS.push(booking);
    // Decrement slot
    const course = COURSES.find((c) => c.id === record.courseId);
    if (course && course.availableSlots > 0) course.availableSlots--;
    return booking;
  }
  static async getByUser(email: string): Promise<IBooking[]> {
    return BOOKINGS.filter((b) => b.email === email);
  }
}

export class Office365UsersService {
  static async MyProfile(): Promise<{ DisplayName: string; Mail: string; JobTitle: string; Department: string }> {
    return {
      DisplayName: "Your Name",
      Mail: "Your_Name@defence.gov.sg",
      JobTitle: "ME4",
      Department: "RSAF/Your Unit",
    };
  }
}
