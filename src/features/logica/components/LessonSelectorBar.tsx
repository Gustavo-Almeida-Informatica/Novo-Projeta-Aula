import React from "react";
import { Lesson } from "../types";

interface LessonSelectorBarProps {
  lessons: Lesson[];
  selectedLessonId: string;
  completedLessonIds: string[];
  onSelectLesson: (id: string) => void;
}

export const LessonSelectorBar: React.FC<LessonSelectorBarProps> = ({
  lessons,
  selectedLessonId,
  completedLessonIds,
  onSelectLesson,
}) => {
  return (
    <div
      className="flex flex-wrap gap-2 w-full"
      role="tablist"
      aria-label="Seleção de lições"
    >
      {lessons.map((les, idx) => {
        const isDone = completedLessonIds.includes(les.id);
        const isCurrent = les.id === selectedLessonId;
        const cleanTitle = les.title.split(". ")[1] || les.title;

        return (
          <button
            key={les.id}
            type="button"
            role="tab"
            aria-selected={isCurrent}
            onClick={() => onSelectLesson(les.id)}
            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs border transition-all cursor-pointer whitespace-normal text-left ${
              isCurrent
                ? "bg-primary/15 border-primary text-foreground font-semibold warm-glow-sm"
                : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                isDone
                  ? "gradient-warm text-primary-foreground"
                  : isCurrent
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {isDone ? "✓" : idx + 1}
            </span>
            <span className="leading-snug whitespace-normal text-left">{cleanTitle}</span>
          </button>
        );
      })}
    </div>
  );
};
