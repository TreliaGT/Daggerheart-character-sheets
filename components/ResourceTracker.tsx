"use client";

import React from "react";

interface ResourceTrackerProps {
  label: string;
  value: number;
  maxValue: number;
  colorScheme: "amber" | "rose" | "purple" | "blue";
  onAdjust: (delta: number) => void;
  type?: "boxes" | "bar";
}

const colorStyles = {
  amber: {
    border: "border-amber-500/30",
    text: "text-amber-400",
    valueText: "text-amber-300",
    fill: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]",
    boxBorder: "border-amber-500/50",
    btnBg: "bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/50 text-amber-300",
  },
  rose: {
    border: "border-rose-500/30",
    text: "text-rose-400",
    valueText: "text-rose-300",
    fill: "bg-rose-500",
    boxBorder: "border-rose-500/50",
    btnBg: "bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/50 text-rose-300",
  },
  purple: {
    border: "border-purple-500/30",
    text: "text-purple-400",
    valueText: "text-purple-300",
    fill: "bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]",
    boxBorder: "border-purple-500/50",
    btnBg: "bg-purple-500/20 hover:bg-purple-500/30 border-purple-500/50 text-purple-300",
  },
  blue: {
    border: "border-blue-500/30",
    text: "text-blue-400",
    valueText: "text-blue-300",
    fill: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]",
    boxBorder: "border-blue-500/50",
    btnBg: "bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/50 text-blue-300",
  },
};

export function ResourceTracker({
  label,
  value,
  maxValue,
  colorScheme,
  onAdjust,
  type = "boxes",
}: ResourceTrackerProps) {
  const styles = colorStyles[colorScheme];

  return (
    <div  className={`bg-slate-900 border ${styles.border} rounded-xl p-4 flex flex-col justify-between shadow-lg`}>
      <div className="flex justify-between items-center mb-2">
        <span className={`${styles.text} font-semibold text-sm`}>{label}</span>
        <span className={`text-xl font-bold ${styles.valueText}`}>
          {value} / {maxValue}
        </span>
      </div>

      {/* Progress Display */}
      {type === "bar" ? (
        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden mb-4 border border-slate-700">
          <div
            className={`${styles.fill} h-full transition-all duration-300`}
            style={{ width: `${(value / maxValue) * 100}%` }}
          />
        </div>
      ) : (
        <div className="flex gap-1 mb-4 justify-center">
          {Array.from({ length: maxValue }).map((_, i) => (
            <div
              key={i}
              className={`h-4 w-full rounded-sm border ${styles.boxBorder} transition-colors ${
                i < value ? styles.fill : "bg-slate-800"
              }`}
            />
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-2">
        <button
          onClick={() => onAdjust(-1)}
          className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 py-1.5 rounded-lg text-sm font-bold transition"
        >
          -1
        </button>
        <button
          onClick={() => onAdjust(1)}
          className={`flex-1 border py-1.5 rounded-lg text-sm font-bold transition ${styles.btnBg}`}
        >
          +1
        </button>
      </div>
    </div>
  );
}