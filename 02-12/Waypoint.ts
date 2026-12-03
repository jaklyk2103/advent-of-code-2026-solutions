export const ALLOWED_WAYPOINT_TYPES = ['r', 'o', 'y', 'g', 'b', 'v'] as const;

export type WaypointType = (typeof ALLOWED_WAYPOINT_TYPES)[number];

export function isWaypointType(value: string): value is WaypointType {
  return (ALLOWED_WAYPOINT_TYPES as readonly string[]).includes(value);
}

export default class Waypoint {
  private waypointId: WaypointType;

  constructor(waypointId: WaypointType) {
    this.waypointId = waypointId;
  }

  toString(): string {
    return this.waypointId;
  }
}
