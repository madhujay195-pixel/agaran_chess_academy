export type MissionItem = {
  id: string;
  label: string;
  completed: number;
  total: number;
  checked: boolean;
};

export type GameResult = "win" | "loss" | "draw";

export type LatestGame = {
  id: string;
  opponent: string;
  result: GameResult;
  timeControl: string;
  ratingChange: number;
  playedAt: string;
};

export type ProgressDataPoint = {
  day: string;
  xp: number;
};

export const dashboardUser = {
  name: "Agaran",
};

export const dashboardStats = {
  todayXp: 450,
  xpGoal: 600,
  currentStreak: 12,
  puzzleRating: 1847,
  ratingChange: 23,
};

export const missionItems: MissionItem[] = [
  {
    id: "woodpecker",
    label: "20 Woodpecker Puzzles",
    completed: 8,
    total: 20,
    checked: false,
  },
  {
    id: "rapid",
    label: "2 Rapid Games",
    completed: 1,
    total: 2,
    checked: false,
  },
  {
    id: "analyse",
    label: "Analyse 2 Games",
    completed: 0,
    total: 2,
    checked: false,
  },
  {
    id: "blindfold",
    label: "Blindfold Practice",
    completed: 0,
    total: 1,
    checked: false,
  },
  {
    id: "reasoning",
    label: "Reasoning Challenge",
    completed: 1,
    total: 1,
    checked: true,
  },
  {
    id: "physical",
    label: "Physical Activity",
    completed: 0,
    total: 1,
    checked: false,
  },
];

export const progressData: ProgressDataPoint[] = [
  { day: "Mon", xp: 320 },
  { day: "Tue", xp: 480 },
  { day: "Wed", xp: 390 },
  { day: "Thu", xp: 550 },
  { day: "Fri", xp: 420 },
  { day: "Sat", xp: 600 },
  { day: "Sun", xp: 450 },
];

export const latestGames: LatestGame[] = [
  {
    id: "1",
    opponent: "ChessMaster42",
    result: "win",
    timeControl: "10+0",
    ratingChange: 12,
    playedAt: "2 hours ago",
  },
  {
    id: "2",
    opponent: "TacticalTiger",
    result: "loss",
    timeControl: "10+0",
    ratingChange: -8,
    playedAt: "5 hours ago",
  },
  {
    id: "3",
    opponent: "EndgameExpert",
    result: "draw",
    timeControl: "15+10",
    ratingChange: 2,
    playedAt: "Yesterday",
  },
  {
    id: "4",
    opponent: "BlitzKing99",
    result: "win",
    timeControl: "5+3",
    ratingChange: 9,
    playedAt: "Yesterday",
  },
];

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" as const },
  { label: "Puzzles", href: "#", icon: "puzzles" as const, disabled: true },
  { label: "Games", href: "#", icon: "games" as const, disabled: true },
  { label: "Analysis", href: "#", icon: "analysis" as const, disabled: true },
  {
    label: "Achievements",
    href: "#",
    icon: "achievements" as const,
    disabled: true,
  },
  {
    label: "Parent Dashboard",
    href: "#",
    icon: "parent" as const,
    disabled: true,
  },
] as const;

export type NavIconName = (typeof navItems)[number]["icon"];
