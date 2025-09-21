import React from "react";

type ArrowDirection = "left" | "right" | "up" | "down";
type ArrowProps = React.SVGProps<SVGSVGElement> & {
  direction: ArrowDirection;
};

const rotationMap: Record<ArrowDirection, number> = {
  up: 180,
  left: 90,
  right: 270,
  down: 0,
};

export default function Chevron({ direction = "right", ...props }: ArrowProps) {
  return (
    <svg
      width="12"
      height="6"
      viewBox="0 0 12 6"
      fill="none"
      className={props.className}
      stroke="currentColor"
      style={{ transform: `rotate(${rotationMap[direction]}deg)` }}
      {...props}
    >
      <path
        d="M10.582 0.716064L5.98583 5.31226"
        className="text-gray-400"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.41797 0.687744L5.98584 5.31226"
        className="text-gray-400"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
