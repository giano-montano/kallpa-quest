import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultCanvas } from "./seed";

export type ChatMsg = { role: "guide" | "user"; text: string; ts: number };

export type Skill = { skill: string; score: number };

export type WorldsProgress = {
  mundo1Completed: boolean;
  mundo2Unlocked: boolean;
  mundo2Completed: boolean;
  bossUnlocked: boolean;
  bossCompleted: boolean;
};

export type User = {
  id: string;
  username: string;
  name: string;
  age: number;
  region: string;
  studyOrTrade: string;
  university: string;
  cycle: string;
  hasExperience: boolean;
  goals: string[];
  heroClass: string;
  xp: number;
  level: number;
  reputation: number;
  streak: number;
  interests: string[];
  worldsProgress: WorldsProgress;
  canvasFoda: Skill[];
  chatHistory: ChatMsg[];
  unlockedMentors: string[];
  currentScenario: number;
  selectedOptions: Record<number, string>;
};

type State = {
  user: User | null;
  setUser: (u: User) => void;
  updateUser: (patch: Partial<User>) => void;
  pushChat: (m: ChatMsg) => void;
  setWorlds: (patch: Partial<WorldsProgress>) => void;
  addXP: (amount: number) => void;
  reset: () => void;
};

export const makeBlankUser = (partial: Partial<User> = {}): User => ({
  id: "u1",
  username: "@Hero",
  name: "",
  age: 18,
  region: "",
  studyOrTrade: "",
  university: "",
  cycle: "",
  hasExperience: false,
  goals: [],
  heroClass: "Novato",
  xp: 0,
  level: 1,
  reputation: 0,
  streak: 1,
  interests: [],
  worldsProgress: { 
    mundo1Completed: false, 
    mundo2Unlocked: false, 
    mundo2Completed: false, 
    bossUnlocked: false,
    bossCompleted: false 
  },
  canvasFoda: defaultCanvas,
  chatHistory: [],
  unlockedMentors: [],
  currentScenario: 0,
  selectedOptions: {},
  ...partial,
});

export const useKallpa = create<State>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      updateUser: (patch) => set((s) => (s.user ? { user: { ...s.user, ...patch } } : s)),
      pushChat: (m) => set((s) => (s.user ? { user: { ...s.user, chatHistory: [...s.user.chatHistory, m] } } : s)),
      setWorlds: (patch) => set((s) => (s.user ? { user: { ...s.user, worldsProgress: { ...s.user.worldsProgress, ...patch } } } : s)),
      addXP: (amount) => set((s) => {
        if (!s.user) return s;
        const newXP = s.user.xp + amount;
        const newLevel = Math.floor(newXP / 1000) + 1;
        return { user: { ...s.user, xp: newXP, level: newLevel } };
      }),
      reset: () => {
        if (typeof window !== "undefined") localStorage.removeItem("kallpaquest-store");
        set({ user: null });
      },
    }),
    { name: "kallpaquest-store" },
  ),
);