import React from "react";
import type { MiniSparklineProps } from "../../types/type";
import { getLast24H, generateSvgPoints } from "../../utilities/calcMiniSparkline";

const MiniSparkline: React.FC<MiniSparklineProps> = ({ coin, isPositive }) => {
  let price24H = getLast24H(coin);
  let width = 100;
  let height = 40;
  let svgPoints = generateSvgPoints(price24H, width, height);

  if (price24H.length === 0) {
    return <div className="text-gray-300 text-xs">————</div>;
  }
  let strokeColor = isPositive ? "#22c55e" : "#ef4444";
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={svgPoints}
        className="opacity-85"
      />
    </svg>
  );
};
export default MiniSparkline;
