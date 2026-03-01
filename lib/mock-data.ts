export type IssueStatus = "pending" | "in-progress" | "resolved"

export type Category =
  | "Roads"
  | "Water"
  | "Electricity"
  | "Sanitation"
  | "Public Safety"
  | "Parks"
  | "Noise"
  | "Other"

export interface Issue {
  id: string
  title: string
  description: string
  category: Category
  location: string
  status: IssueStatus
  priority: number
  likes: number
  comments: number
  confirmations: number
  daysPending: number
  imageUrl?: string
  user: {
    name: string
    avatar: string
  }
  createdAt: string
}

export interface LeaderboardEntry {
  rank: number
  issue: Issue
}

export const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Massive pothole on MG Road",
    description:
      "A dangerous pothole has formed near the intersection of MG Road and Brigade Road, causing damage to vehicles and posing a safety hazard to two-wheeler riders.",
    category: "Roads",
    location: "MG Road & Brigade Road, Bengaluru",
    status: "pending",
    priority: 92,
    likes: 48,
    comments: 12,
    confirmations: 35,
    daysPending: 7,
    imageUrl: "/images/pothole-road.jpg",
    user: { name: "Rishi Dewal", avatar: "RD" },
    createdAt: "2h ago",
  },
  {
    id: "2",
    title: "Broken street light on NH-44",
    description:
      "The street light near the bus stop on NH-44 has been out for over a week, making the area very dark and unsafe at night for pedestrians and commuters.",
    category: "Electricity",
    location: "NH-44, Bus Stop, Gurugram",
    status: "in-progress",
    priority: 85,
    likes: 31,
    comments: 8,
    confirmations: 22,
    daysPending: 12,
    user: { name: "Lakshit Thakral", avatar: "LT" },
    createdAt: "5h ago",
  },
  {
    id: "3",
    title: "Water leakage near Lodhi Garden",
    description:
      "There is a significant water leak from a pipe near the entrance of Lodhi Garden. Water is flowing onto the walkway and creating a slip hazard for morning walkers.",
    category: "Water",
    location: "Lodhi Garden Entrance, New Delhi",
    status: "pending",
    priority: 78,
    likes: 25,
    comments: 6,
    confirmations: 18,
    daysPending: 3,
    imageUrl: "/images/water-leak.jpg",
    user: { name: "Revant Jain", avatar: "RJ" },
    createdAt: "1d ago",
  },
  {
    id: "4",
    title: "Overflowing garbage bins at Chandni Chowk",
    description:
      "The garbage bins at Chandni Chowk market haven't been collected in days and are overflowing, attracting stray animals and causing unpleasant odors near food stalls.",
    category: "Sanitation",
    location: "Chandni Chowk, Old Delhi",
    status: "resolved",
    priority: 65,
    likes: 42,
    comments: 15,
    confirmations: 30,
    daysPending: 0,
    user: { name: "Lavanya Khanna", avatar: "LK" },
    createdAt: "3d ago",
  },
  {
    id: "5",
    title: "Broken playground equipment in Cubbon Park",
    description:
      "The swing set in Cubbon Park has a broken chain and the slide has sharp edges. Children could be injured if they play on this equipment.",
    category: "Parks",
    location: "Cubbon Park, Bengaluru",
    status: "in-progress",
    priority: 72,
    likes: 38,
    comments: 10,
    confirmations: 25,
    daysPending: 5,
    imageUrl: "/images/broken-park.jpg",
    user: { name: "Rishi Dewal", avatar: "RD" },
    createdAt: "2d ago",
  },
  {
    id: "6",
    title: "Noise pollution from construction site in Noida",
    description:
      "Construction work on Sector 62 is happening well past the legal hours, continuing until midnight and disturbing nearby residents in the housing society.",
    category: "Noise",
    location: "Sector 62, Noida",
    status: "pending",
    priority: 55,
    likes: 19,
    comments: 7,
    confirmations: 14,
    daysPending: 2,
    user: { name: "Vani Bhardwaj", avatar: "VB" },
    createdAt: "12h ago",
  },
  {
    id: "7",
    title: "Missing traffic sign at Connaught Place",
    description:
      "The stop sign at the intersection near Connaught Place inner circle was knocked down by a vehicle and has not been replaced, causing near-miss accidents daily.",
    category: "Public Safety",
    location: "Connaught Place, New Delhi",
    status: "pending",
    priority: 88,
    likes: 55,
    comments: 20,
    confirmations: 40,
    daysPending: 4,
    user: { name: "Revant Jain", avatar: "RJ" },
    createdAt: "8h ago",
  },
  {
    id: "8",
    title: "Cracked footpath near school zone in Chandigarh",
    description:
      "The footpath on Sector 17 near DAV School has large cracks and uneven sections that are a tripping hazard for children walking to school every morning.",
    category: "Roads",
    location: "Sector 17, Chandigarh",
    status: "pending",
    priority: 80,
    likes: 36,
    comments: 9,
    confirmations: 28,
    daysPending: 10,
    imageUrl: "/images/cracked-sidewalk.jpg",
    user: { name: "Lavanya Khanna", avatar: "LK" },
    createdAt: "4d ago",
  },
  {
    id: "9",
    title: "Clogged open drain near Hawa Mahal",
    description:
      "The open drain on the main road near Hawa Mahal is severely clogged with garbage and plastic waste, causing waterlogging during rains and a foul smell for tourists and locals.",
    category: "Sanitation",
    location: "Hawa Mahal Road, Jaipur",
    status: "pending",
    priority: 74,
    likes: 29,
    comments: 11,
    confirmations: 20,
    daysPending: 6,
    imageUrl: "/images/clogged-drain.jpg",
    user: { name: "Vani Bhardwaj", avatar: "VB" },
    createdAt: "6h ago",
  },
]

export const mockUser = {
  name: "Rishi Dewal",
  email: "rishi.dewal@email.com",
  avatar: "RD",
  points: 1250,
  badge: "Gold Civic Leader" as const,
  issuesReported: 24,
  issuesResolved: 18,
  joinedDate: "January 2025",
}

export const badges = [
  {
    name: "Bronze Reporter",
    description: "Report your first 5 issues",
    threshold: 5,
    color: "bg-amber-700",
  },
  {
    name: "Silver Citizen",
    description: "Report 15 issues and get 5 resolved",
    threshold: 15,
    color: "bg-gray-400",
  },
  {
    name: "Gold Civic Leader",
    description: "Report 20+ issues with 15+ resolved",
    threshold: 20,
    color: "bg-yellow-500",
  },
]

export const categories: Category[] = [
  "Roads",
  "Water",
  "Electricity",
  "Sanitation",
  "Public Safety",
  "Parks",
  "Noise",
  "Other",
]

export const dashboardStats = {
  totalIssues: 156,
  highPriority: 23,
  resolved: 89,
  avgResponseTime: "2.4 days",
}
