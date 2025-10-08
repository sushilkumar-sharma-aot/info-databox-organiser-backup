import React from "react";

interface CircularProgressProps {
  used: number;
  total: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  active: number;
  invited: number;
  suspended: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  used,
  total,
  label,
  size = 120,
  strokeWidth = 8,
  active = 10,
  invited = 10,
  suspended = 10,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const percentage = (used / total) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Calculate proportions
  const totalCount = active + invited + suspended;
  const activePercent = (active / totalCount) * 100;
  const invitedPercent = (invited / totalCount) * 100;
  const suspendedPercent = (suspended / totalCount) * 100;

  // Calculate angles (360 degrees total)
  const activeAngle = (activePercent / 100) * 360;
  const invitedAngle = (invitedPercent / 100) * 360;
  const suspendedAngle = (suspendedPercent / 100) * 360;

  // For multiple arcs approach
  const getArcPath = (startAngle: number, endAngle: number) => {
    const start = startAngle - 90; // -90 to start from top
    const end = endAngle - 90;

    const startRad = (start * Math.PI) / 180;
    const endRad = (end * Math.PI) / 180;

    const x1 = size / 2 + radius * Math.cos(startRad);
    const y1 = size / 2 + radius * Math.sin(startRad);
    const x2 = size / 2 + radius * Math.cos(endRad);
    const y2 = size / 2 + radius * Math.sin(endRad);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  // Calculate the actual display angle based on usage
  const displayAngle = (percentage / 100) * 360;

  // Create segments based on USED count proportions
  let currentAngle = 0;
  const segments = [];

  // Calculate used portions of each category
  const usedActive = Math.min(active, used);
  const usedInvited = Math.min(invited, Math.max(0, used - usedActive));
  const usedSuspended = Math.min(
    suspended,
    Math.max(0, used - usedActive - usedInvited)
  );

  const usedTotal = usedActive + usedInvited + usedSuspended;

  if (usedTotal > 0) {
    // Active segment (Blue)
    if (usedActive > 0) {
      const angle = (usedActive / usedTotal) * displayAngle;
      segments.push({
        color: "#3b82f6",
        path: getArcPath(currentAngle, currentAngle + angle),
        angle: angle,
      });
      currentAngle += angle;
    }

    // Invited segment (Yellow)
    if (usedInvited > 0) {
      const angle = (usedInvited / usedTotal) * displayAngle;
      segments.push({
        color: "#eab308",
        path: getArcPath(currentAngle, currentAngle + angle),
        angle: angle,
      });
      currentAngle += angle;
    }

    // Suspended segment (Red)
    if (usedSuspended > 0) {
      const angle = (usedSuspended / usedTotal) * displayAngle;
      segments.push({
        color: "#ef4444",
        path: getArcPath(currentAngle, currentAngle + angle),
        angle: angle,
      });
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg width={size} height={size}>
          {/* Background circle (gray - shows vacant space) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Progress segments */}
          {segments.map((segment, index) => (
            <path
              key={index}
              d={segment.path}
              stroke={segment.color}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeLinecap="round"
              className="transition-all duration-300 ease-in-out"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">
              {used}/{total}
            </p>
            <p className="text-sm text-gray-600">{label}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
