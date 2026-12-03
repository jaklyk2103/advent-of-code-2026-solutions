import Waypoint from "./Waypoint";
import { calculateDistanceBetweenTwoWaypoints } from "./waypointsDistance";

export default class WaypointRobot {
  private currentWaypoint: Waypoint;
  private travelledDistance: number;

  constructor() {
    this.currentWaypoint = new Waypoint('r');
    this.travelledDistance = 0;
  }

  getTravelledDistance() {
    return this.travelledDistance;
  }

  goToWaypoint(destinationWaypoint: Waypoint) {
    const distanceToDestinationWaypoint = calculateDistanceBetweenTwoWaypoints(this.currentWaypoint, destinationWaypoint);
    this.travelledDistance += distanceToDestinationWaypoint;
    this.currentWaypoint = destinationWaypoint;
  }
}
