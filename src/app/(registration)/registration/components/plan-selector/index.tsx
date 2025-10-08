// components/PlanSelector.tsx
import React, { useState } from 'react';

interface PlanOption {
  id: string;
  name: string;
  price: number;
}

interface PlanSelectorProps {
  selectedPlan: PlanOption;
  onPlanChange: (plan: PlanOption) => void;
  availablePlans?: PlanOption[];
}

export const PlanSelector: React.FC<PlanSelectorProps> = ({
  selectedPlan,
  onPlanChange,
  availablePlans = [
    { id: 'basic', name: 'Basic plan', price: 15 },
    { id: 'pro', name: 'Pro plan', price: 25 },
    { id: 'enterprise', name: 'Enterprise plan', price: 45 }
  ]
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (plan: PlanOption) => {
    onPlanChange(plan);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        className="relative w-full cursor-pointer rounded-lg bg-secondary text-white py-4 pl-4 pr-10 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="block truncate font-medium">
          {selectedPlan.name}
        </span>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
          <svg
            className={`h-5 w-5 text-white transform transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          {availablePlans.map((plan) => (
            <button
              key={plan.id}
              type="button"
              className="relative cursor-pointer select-none py-3 pl-4 pr-4 text-gray-900 hover:text-white w-full text-left font-medium"
              onClick={() => handleSelect(plan)}
            >
              {plan.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};