export const ORIGIN_COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // emerald
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
];

export function getOriginColor(index: number): string {
  return ORIGIN_COLORS[index % ORIGIN_COLORS.length];
}

export const MIDPOINT_COLOR = '#22c55e';
export const ROUTE_COLORS = ORIGIN_COLORS;
