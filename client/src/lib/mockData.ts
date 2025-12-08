export const countries = [
  { id: "us", name: "United States", flag: "🇺🇸", boards: ["common-core", "montessori"] },
  { id: "uk", name: "United Kingdom", flag: "🇬🇧", boards: ["national-curriculum", "cambridge"] },
  { id: "in", name: "India", flag: "🇮🇳", boards: ["cbse", "icse", "state"] },
  { id: "au", name: "Australia", flag: "🇦🇺", boards: ["australian-curriculum"] },
  { id: "ca", name: "Canada", flag: "🇨🇦", boards: ["provincial", "ib"] },
  { id: "sg", name: "Singapore", flag: "🇸🇬", boards: ["moe", "ib"] },
];

export const boards: Record<string, { id: string; name: string; description: string }[]> = {
  us: [
    { id: "common-core", name: "Common Core", description: "Standard curriculum across most US states" },
    { id: "montessori", name: "Montessori", description: "Child-centered educational approach" },
  ],
  uk: [
    { id: "national-curriculum", name: "National Curriculum", description: "Standard UK education framework" },
    { id: "cambridge", name: "Cambridge", description: "International education standards" },
  ],
  in: [
    { id: "cbse", name: "CBSE", description: "Central Board of Secondary Education" },
    { id: "icse", name: "ICSE", description: "Indian Certificate of Secondary Education" },
    { id: "state", name: "State Board", description: "State-specific curriculum" },
  ],
  au: [
    { id: "australian-curriculum", name: "Australian Curriculum", description: "National curriculum framework" },
  ],
  ca: [
    { id: "provincial", name: "Provincial", description: "Province-specific curriculum" },
    { id: "ib", name: "IB Programme", description: "International Baccalaureate" },
  ],
  sg: [
    { id: "moe", name: "MOE Curriculum", description: "Ministry of Education Singapore" },
    { id: "ib", name: "IB Programme", description: "International Baccalaureate" },
  ],
};

export const subjects = [
  { id: "math", name: "Mathematics", icon: "Calculator", color: "bg-blue-500 dark:bg-blue-600", progress: 45 },
  { id: "science", name: "Science", icon: "Microscope", color: "bg-green-500 dark:bg-green-600", progress: 30 },
  { id: "language", name: "Language Arts", icon: "BookOpen", color: "bg-purple-500 dark:bg-purple-600", progress: 60 },
  { id: "social", name: "Social Studies", icon: "Globe", color: "bg-orange-500 dark:bg-orange-600", progress: 20 },
  { id: "art", name: "Creative Arts", icon: "Palette", color: "bg-pink-500 dark:bg-pink-600", progress: 75 },
  { id: "music", name: "Music", icon: "Music", color: "bg-cyan-500 dark:bg-cyan-600", progress: 10 },
];

export const videos = [
  {
    id: "v1",
    title: "Counting Fun: Numbers 1-10",
    subject: "math",
    youtubeId: "DR-cfDsHCGA",
    duration: "5:32",
    points: 50,
    watched: true,
    thumbnail: "https://img.youtube.com/vi/DR-cfDsHCGA/mqdefault.jpg",
  },
  {
    id: "v2",
    title: "The Solar System Adventure",
    subject: "science",
    youtubeId: "libKVRa01L8",
    duration: "8:15",
    points: 75,
    watched: false,
    thumbnail: "https://img.youtube.com/vi/libKVRa01L8/mqdefault.jpg",
  },
  {
    id: "v3",
    title: "ABC Phonics Song",
    subject: "language",
    youtubeId: "BELlZKpi1Zs",
    duration: "4:20",
    points: 40,
    watched: true,
    thumbnail: "https://img.youtube.com/vi/BELlZKpi1Zs/mqdefault.jpg",
  },
  {
    id: "v4",
    title: "Shapes All Around Us",
    subject: "math",
    youtubeId: "OEbRDtCAFdU",
    duration: "6:45",
    points: 60,
    watched: false,
    thumbnail: "https://img.youtube.com/vi/OEbRDtCAFdU/mqdefault.jpg",
  },
  {
    id: "v5",
    title: "Amazing Animals",
    subject: "science",
    youtubeId: "OwRmivbNgQk",
    duration: "7:30",
    points: 65,
    watched: false,
    thumbnail: "https://img.youtube.com/vi/OwRmivbNgQk/mqdefault.jpg",
  },
  {
    id: "v6",
    title: "Colors and Painting",
    subject: "art",
    youtubeId: "bIE2PL_PXSI",
    duration: "5:00",
    points: 45,
    watched: true,
    thumbnail: "https://img.youtube.com/vi/bIE2PL_PXSI/mqdefault.jpg",
  },
];

export const quizQuestions = [
  {
    id: "q1",
    videoId: "v1",
    question: "How many fingers do you have on one hand?",
    options: ["3", "4", "5", "6"],
    correctAnswer: 2,
    points: 20,
  },
  {
    id: "q2",
    videoId: "v1",
    question: "What number comes after 7?",
    options: ["6", "8", "9", "5"],
    correctAnswer: 1,
    points: 20,
  },
  {
    id: "q3",
    videoId: "v2",
    question: "Which planet is closest to the Sun?",
    options: ["Earth", "Mars", "Mercury", "Venus"],
    correctAnswer: 2,
    points: 25,
  },
];

export const leaderboard = [
  { id: "1", name: "Emma S.", avatar: "ES", points: 2450, rank: 1 },
  { id: "2", name: "Liam T.", avatar: "LT", points: 2280, rank: 2 },
  { id: "3", name: "Olivia M.", avatar: "OM", points: 2150, rank: 3 },
  { id: "4", name: "Noah K.", avatar: "NK", points: 1980, rank: 4 },
  { id: "5", name: "Ava J.", avatar: "AJ", points: 1850, rank: 5 },
  { id: "6", name: "You", avatar: "ME", points: 1720, rank: 6, isCurrentUser: true },
  { id: "7", name: "Sophia R.", avatar: "SR", points: 1650, rank: 7 },
  { id: "8", name: "Mason P.", avatar: "MP", points: 1520, rank: 8 },
];

export const achievements = [
  { id: "a1", title: "First Steps", description: "Watch your first video", earned: true, icon: "Play" },
  { id: "a2", title: "Quiz Master", description: "Get 100% on 5 quizzes", earned: true, icon: "Trophy" },
  { id: "a3", title: "Streak Star", description: "Learn 7 days in a row", earned: false, icon: "Flame" },
  { id: "a4", title: "Explorer", description: "Try all subjects", earned: false, icon: "Compass" },
  { id: "a5", title: "Point Collector", description: "Earn 1000 points", earned: true, icon: "Star" },
];

export const contentSuggestions = [
  {
    id: "s1",
    title: "Fun with Fractions",
    youtubeUrl: "https://youtube.com/watch?v=abc123",
    subject: "math",
    gradeLevel: "K-2",
    submittedBy: "Parent123",
    votes: 45,
    status: "pending" as const,
  },
  {
    id: "s2",
    title: "Weather Wonders",
    youtubeUrl: "https://youtube.com/watch?v=def456",
    subject: "science",
    gradeLevel: "K-2",
    submittedBy: "Teacher_Sara",
    votes: 78,
    status: "approved" as const,
  },
  {
    id: "s3",
    title: "Story Time: The Little Engine",
    youtubeUrl: "https://youtube.com/watch?v=ghi789",
    subject: "language",
    gradeLevel: "Pre-K",
    submittedBy: "Mom_of_3",
    votes: 23,
    status: "pending" as const,
  },
  {
    id: "s4",
    title: "Dinosaur Discovery",
    youtubeUrl: "https://youtube.com/watch?v=jkl012",
    subject: "science",
    gradeLevel: "K-2",
    submittedBy: "ScienceDad",
    votes: 12,
    status: "rejected" as const,
  },
];

export const userProfile = {
  id: "user1",
  name: "Alex",
  avatar: "AL",
  totalPoints: 1720,
  videosWatched: 24,
  quizzesCompleted: 18,
  currentStreak: 5,
  country: "us",
  board: "common-core",
  role: "child" as const,
};

export const parentProfile = {
  id: "parent1",
  name: "Sarah Johnson",
  email: "sarah@example.com",
  role: "parent" as const,
  childrenIds: ["user1"],
  ratingsGiven: 15,
  suggestionsSubmitted: 3,
};
