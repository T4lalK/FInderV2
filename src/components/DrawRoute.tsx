import { nodeById } from '../data/storeGraph';
import styles from './StoreMap.module.css';

interface DrawRouteProps {
  /** Node ids in walking order: where you are now, then the way to the next stop. */
  path: string[];
  /** The number shown in the dot at the next stop. None on the way to the checkout. */
  stopNumber?: number;
}

// Our grid (origin bottom left, y up) -> map picture (floor tiles, origin top left, y down)
function toMap(node: { x: number; y: number }) {
  return {
    x: 2.053 * node.x - 5.45,
    y: 90.5 - 2.113 * node.y
  };
}

export default function DrawRoute({ path, stopNumber }: DrawRouteProps) {
  if (path.length === 0) {
    return null;
  }
  const points = path.map(nodeById).map(toMap);
  const start = points[0];
  const goal = points[points.length - 1];

  return (
    <svg viewBox="-3 -3 139 87" className={styles.route}>
      <polyline
        points={points.map((p) => `${String(p.x)},${String(p.y)}`).join(' ')}
        fill="none"
        stroke="#e4572e"
        strokeWidth={0.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Where you are now */}
      <circle
        cx={start.x}
        cy={start.y}
        r={1.1}
        fill="#fcf0d6"
        stroke="#e4572e"
        strokeWidth={0.4}
      />
      {/* Where to go next, with its number */}
      <circle
        cx={goal.x}
        cy={goal.y}
        r={1.8}
        fill="#e4572e"
        stroke="#fcf0d6"
        strokeWidth={0.4}
      />
      {stopNumber !== undefined && (
        <text
          x={goal.x}
          y={goal.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fcf0d6"
          fontSize={2}
          fontWeight={800}
        >
          {stopNumber}
        </text>
      )}
    </svg>
  );
}
