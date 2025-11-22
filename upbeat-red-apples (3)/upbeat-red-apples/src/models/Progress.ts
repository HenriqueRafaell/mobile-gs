export interface UserProgress {
  userId: string;
  coursesStarted: string[];
  coursesCompleted: string[];
  totalHoursStudied: number;
  currentStreak: number;
  achievements: Achievement[];
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  id: string;
  type: 'course_started' | 'course_completed' | 'achievement_unlocked';
  date: Date;
  description: string;
  courseId?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}