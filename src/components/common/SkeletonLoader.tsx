import React from "react";

interface SkeletonLoaderProps {
  label?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ label = "Loading..." }) => {
  return (
    <div className="space-y-4 animate-fade-in" aria-busy="true" aria-label={label}>
      <div className="h-32 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between animate-pulse">
        <div className="h-4 w-40 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-7 w-72 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-3 w-56 bg-slate-100 dark:bg-slate-800 rounded" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="h-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2.5 animate-pulse"
          >
            <div className="h-3 w-20 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-6 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};
