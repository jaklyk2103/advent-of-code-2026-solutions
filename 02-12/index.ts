import { readFile } from "fs/promises";
import Waypoint, { ALLOWED_WAYPOINT_TYPES, isWaypointType } from "./Waypoint";
import WaypointRobot from "./WaypointRobot";
import { rearrangeRobotInputForLongestDistance } from "./rearrangeRobotInputForLongestDistance";

async function loadInputFile(filename: string) {
  return await readFile(`./${filename}`, "utf-8");
}

function startRobotWithTheInput(robot: WaypointRobot, input: string) {
  Array.from(input.trim()).forEach((character) => {
    if (!isWaypointType(character)) {
      console.error("Incorrect waypoint type in input for: ", character);
      process.exit(0);
    }

    const destinationWaypoint = new Waypoint(character);
    robot.goToWaypoint(destinationWaypoint);
  });
}

const input = await loadInputFile("01-input.txt");

const waypointRobot1 = new WaypointRobot();

startRobotWithTheInput(waypointRobot1, input);

console.log(
  "Distance passed by robot: ",
  waypointRobot1.getTravelledDistance(),
);

const waypointRobot2 = new WaypointRobot();
const rearrangedInputForLongestDistance =
  rearrangeRobotInputForLongestDistance(input);

startRobotWithTheInput(waypointRobot2, rearrangedInputForLongestDistance);

console.log(
  "Distance passed by robot with rearranged input: ",
  waypointRobot2.getTravelledDistance(),
);
