import type React from 'react';

export interface User {
  fullName: string;
  isAdmin: boolean;
  // FIX: Add optional username and password to User interface to support login functionality.
  username?: string;
  password?: string;
}

export interface Announcement {
  id: number;
  author: string;
  content: string;
  timestamp: string;
}

export interface Lecture {
  id: number;
  title: string;
  url: string;
}

export interface Tool {
  id: number;
  name: string;
  icon: React.ReactNode;
  url: string;
}

export interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  ANNOUNCEMENTS = 'ANNOUNCEMENTS',
  STUDY_FILES = 'STUDY_FILES',
  HELPER_TOOLS = 'HELPER_TOOLS',
  TODO_POMODORO = 'TODO_POMODORO',
  STUDY_SCHEDULE = 'STUDY_SCHEDULE',
  HELP = 'HELP'
}

// Types for Study Schedule
export interface ScheduleEntry {
  subject: string;
  location?: string;
}

export type DailySchedule = {
  [timeSlot: string]: ScheduleEntry | null;
};

export type WeeklySchedule = {
  [day: string]: DailySchedule;
};

export type FullSchedule = {
  [group: string]: {
    [weekType: string]: WeeklySchedule;
  };
};