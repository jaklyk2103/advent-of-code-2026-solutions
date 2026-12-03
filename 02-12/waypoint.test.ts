import { describe, expect, test } from 'vitest';
import Waypoint from './Waypoint';
import { calculateDistanceBetweenTwoWaypoints } from './waypointsDistance';

describe('waypoint logic tests', () => {
  test('correctly calculates the distance from "r" to "v" waypoint', () => {
    const waypointR = new Waypoint('r');
    const waypointV = new Waypoint('v')

    expect(calculateDistanceBetweenTwoWaypoints(waypointR, waypointV)).toBe(5);
  });

  test.each([
    ['r', 'o', 1],
    ['r', 'y', 2],
    ['r', 'g', 3],
    ['r', 'b', 4],
    ['r', 'v', 5],

    ['o', 'y', 1],
    ['o', 'g', 2],
    ['o', 'b', 3],
    ['o', 'v', 4],

    ['y', 'g', 1],
    ['y', 'b', 2],
    ['y', 'v', 3],

    ['g', 'b', 1],
    ['g', 'v', 2],

    ['b', 'v', 1],

    ['v', 'r', 1],
    ['v', 'o', 2],
    ['v', 'y', 3],
    ['v', 'g', 4],
    ['v', 'b', 5],
  ])('correctly calculates the distance from "%s" to "%s" waypoint', (waypointA, waypointB, expectedDistance) => {
    const waypointAInstance = new Waypoint(waypointA as any);
    const waypointBInstance = new Waypoint(waypointB as any);

    expect(calculateDistanceBetweenTwoWaypoints(waypointAInstance, waypointBInstance)).toBe(expectedDistance);
  });
})
