import type Waypoint from "./Waypoint";

export const WAYPOINT_ORDER = "roygbv";

export function calculateDistanceBetweenTwoWaypoints(
  waypointA: Waypoint,
  waypointB: Waypoint,
): number {
  const indexOfWaypointA = WAYPOINT_ORDER.indexOf(String(waypointA));
  const rightFromWaypointA = WAYPOINT_ORDER.slice(indexOfWaypointA + 1);

  const isWaypointBRightToTheWaypointA = rightFromWaypointA.includes(
    String(waypointB),
  );

  return isWaypointBRightToTheWaypointA
    ? rightFromWaypointA.indexOf(String(waypointB)) + 1
    : WAYPOINT_ORDER.indexOf(String(waypointB)) + 1 + rightFromWaypointA.length;
}
