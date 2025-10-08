import React from "react";

interface StepProgressBarProps {
  currentStep: number; // 1-based index
  totalSteps: number;
}

const StepProgressBar: React.FC<StepProgressBarProps> = ({ currentStep, totalSteps }) => {
  // clamp values
  const safeCurrent = Math.min(Math.max(currentStep, 0), totalSteps);

  return (
    <div className="w-[70vw] mx-auto flex items-center gap-10">
      {Array.from({ length: totalSteps }, (_, index) => {
        const step = index + 1;
        const isCompleted = step <= safeCurrent;

        return (
          <div
            key={index}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              isCompleted ? "bg-[#3D3C70]" : "bg-gray-300"
            }`}
          />
        );
      })}
    </div>
  );
};

export default StepProgressBar;
