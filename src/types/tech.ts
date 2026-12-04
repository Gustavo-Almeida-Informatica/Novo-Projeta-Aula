export type TabType = 'historia' | 'hardware' | 'software' | 'sobre' | 'perfil';

export interface TimelineEra {
  id: string;
  period: string;
  yearRange: string;
  title: string;
  highlight: string;
  badge: string;
  description: string;
  techMilestones: string[];
  keyFigures: string[];
  specs: {
    transistorCount: string;
    clockSpeed: string;
    storage: string;
    architecture: string;
  };
  impact: string;
  image?: string;
  icon: string;
}

export interface HardwarePart {
  id: string;
  name: string;
  category: string;
  jumpFactor: string;
  vintage: {
    name: string;
    era: string;
    specs: string;
    description: string;
    efficiency: string;
    physicalSize: string;
    voltage: string;
    interconnect: string;
    curiosity: string;
  };
  modern: {
    name: string;
    era: string;
    specs: string;
    description: string;
    efficiency: string;
    lithography?: string;
    powerTdp?: string;
    interfaceBus?: string;
    physicalSize?: string;
    voltage?: string;
    interconnect?: string;
    curiosity: string;
  };
}

export interface PCBuildStep {
  stepNumber: number;
  id: string;
  title: string;
  shortDesc: string;
  detailedGuide: string[];
  keyWarning: string;
  toolsNeeded: string[];
  icon: string;
  estimatedMinutes: number;
}

export interface OperatingSystem {
  id: 'windows' | 'linux' | 'macos';
  name: string;
  subtitle: string;
  marketShare: string;
  kernel: string;
  releaseYear: string;
  creator: string;
  description: string;
  primaryUse: string;
  strengths: string[];
  weaknesses: string[];
  architectureLayers: {
    name: string;
    role: string;
  }[];
  benchmarks: {
    gaming: number; // 0 - 100
    servers: number;
    developer: number;
    creative: number;
    efficiency: number;
  };
  terminalSample: {
    shellName: string;
    prompt: string;
    command: string;
    output: string[];
  };
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: 'historia' | 'hardware' | 'software';
}

export interface UserProfile {
  name: string;
  nickname: string;
  email: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  role: string;
  avatarUrl: string;
  unlockedBadges: {
    id: string;
    title: string;
    desc: string;
    icon: string;
    color: string;
  }[];
}

export interface SlothErrorState {
  code: string;
  title: string;
  description: string;
  tip: string;
  isSleeping: boolean;
}
