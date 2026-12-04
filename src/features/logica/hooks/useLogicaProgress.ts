import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { VISUALG_BASICO_LESSONS, VISUALG_INTERMEDIARIO_LESSONS } from "../data/visualgLessons";
import { HTML_BASICO_LESSONS, HTML_INTERMEDIARIO_LESSONS, CSS_BASICO_LESSONS, CSS_INTERMEDIARIO_LESSONS } from "../data/webLessons";
import { EXERCISES_DATA } from "../data/exercisesData";
import { PROJECTS_DATA } from "../data/projectsData";

export interface LogicaProgressState {
  completedLessons: string[];
  solvedExercises: Record<string, { isCorrect: boolean; points: number; answeredAt: string }>;
  completedProjects: string[];
}

const DEFAULT_STATE: LogicaProgressState = {
  completedLessons: [],
  solvedExercises: {},
  completedProjects: [],
};

export function useLogicaProgress() {
  const { user } = useAuth();
  const storageKey = user ? `projeta_aula_progress_${user.id}` : `projeta_aula_progress_guest`;

  const [progress, setProgress] = useState<LogicaProgressState>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_STATE;
  });

  // Reload progress when user changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setProgress(JSON.parse(saved));
      } else {
        setProgress(DEFAULT_STATE);
      }
    } catch {
      setProgress(DEFAULT_STATE);
    }
  }, [storageKey]);

  const saveProgress = useCallback(
    (updater: (prev: LogicaProgressState) => LogicaProgressState) => {
      setProgress((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [storageKey]
  );

  const markLessonCompleted = useCallback(
    (lessonId: string) => {
      saveProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
        };
      });
    },
    [saveProgress]
  );

  const toggleLessonCompleted = useCallback(
    (lessonId: string) => {
      saveProgress((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        return {
          ...prev,
          completedLessons: exists
            ? prev.completedLessons.filter((id) => id !== lessonId)
            : [...prev.completedLessons, lessonId],
        };
      });
    },
    [saveProgress]
  );

  const submitExercise = useCallback(
    (exerciseId: string, isCorrect: boolean, points: number) => {
      saveProgress((prev) => ({
        ...prev,
        solvedExercises: {
          ...prev.solvedExercises,
          [exerciseId]: {
            isCorrect,
            points: isCorrect ? points : 0,
            answeredAt: new Date().toISOString(),
          },
        },
      }));
    },
    [saveProgress]
  );

  const markProjectCompleted = useCallback(
    (projectId: string) => {
      saveProgress((prev) => {
        if (prev.completedProjects.includes(projectId)) return prev;
        return {
          ...prev,
          completedProjects: [...prev.completedProjects, projectId],
        };
      });
    },
    [saveProgress]
  );

  const toggleProjectCompleted = useCallback(
    (projectId: string) => {
      saveProgress((prev) => {
        const exists = prev.completedProjects.includes(projectId);
        return {
          ...prev,
          completedProjects: exists
            ? prev.completedProjects.filter((id) => id !== projectId)
            : [...prev.completedProjects, projectId],
        };
      });
    },
    [saveProgress]
  );

  const resetProgress = useCallback(() => {
    saveProgress(() => DEFAULT_STATE);
  }, [saveProgress]);

  // Statistics
  const totalVisualgLessons = VISUALG_BASICO_LESSONS.length + VISUALG_INTERMEDIARIO_LESSONS.length;
  const completedVisualgLessons = progress.completedLessons.filter((id) => id.startsWith("vg-")).length;
  const visualgPercent = totalVisualgLessons > 0 ? Math.round((completedVisualgLessons / totalVisualgLessons) * 100) : 0;

  const totalWebLessons =
    HTML_BASICO_LESSONS.length +
    HTML_INTERMEDIARIO_LESSONS.length +
    CSS_BASICO_LESSONS.length +
    CSS_INTERMEDIARIO_LESSONS.length;
  const completedWebLessons = progress.completedLessons.filter((id) => id.startsWith("html-") || id.startsWith("css-")).length;
  const webPercent = totalWebLessons > 0 ? Math.round((completedWebLessons / totalWebLessons) * 100) : 0;

  const totalExercises = EXERCISES_DATA.length;
  const correctExercisesCount = Object.values(progress.solvedExercises).filter((e) => e.isCorrect).length;
  const exercisesPercent = totalExercises > 0 ? Math.round((correctExercisesCount / totalExercises) * 100) : 0;

  const totalPoints = Object.values(progress.solvedExercises).reduce((sum, e) => sum + (e.points || 0), 0);
  const totalProjects = PROJECTS_DATA.length;
  const completedProjectsCount = progress.completedProjects.length;

  const overallPercent = Math.round(
    ((completedVisualgLessons + completedWebLessons + correctExercisesCount + completedProjectsCount) /
      (totalVisualgLessons + totalWebLessons + totalExercises + totalProjects)) *
      100
  );

  return {
    progress,
    markLessonCompleted,
    toggleLessonCompleted,
    submitExercise,
    markProjectCompleted,
    toggleProjectCompleted,
    resetProgress,
    stats: {
      completedVisualgLessons,
      totalVisualgLessons,
      visualgPercent,
      completedWebLessons,
      totalWebLessons,
      webPercent,
      correctExercisesCount,
      totalExercises,
      exercisesPercent,
      totalPoints,
      completedProjectsCount,
      totalProjects,
      overallPercent,
    },
  };
}
