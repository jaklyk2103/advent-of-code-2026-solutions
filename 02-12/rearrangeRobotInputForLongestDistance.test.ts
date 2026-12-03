import { describe, test, expect } from "vitest";
import { rearrangeRobotInputForLongestDistance } from "./rearrangeRobotInputForLongestDistance";

describe("rearranging robot input for longest distance tests", () => {
  test.each([
    ["rrggygbrvrobogbvroob", "rrrrrvvbbbbggggyoooo"],
    [
      "ogvyobobborvrrrgoyoyoygyygbvborrrgvovgvboorvg",
      "rrrrrrrrvvvvvvvbbbbbbgggggggyyyyyyooooooooooo",
    ],
    ["oobyrogbgvvyvgobbgvryrorgobgoggg", "rrrrvvvvbbbbbgggggggggyyyooooooo"],
    [
      "bbgbyvgggogyovvvbogbbyvgogvoybrryyvbo",
      "rrvvvvvvvbbbbbbbbggggggggyyyyyyoooooo",
    ],
    ["rbybogvogorbbrygvgoyorrrgorbobov", "rrrrrrrvvvbbbbbbgggggyyyoooooooo"],
    [
      "ygbgyvyobvyryoobbbogooorbbbrvygrvgoogrrrvbrrgoyv",
      "rrrrrrrrrvvvvvvbbbbbbbbbgggggggyyyyyyyoooooooooo",
    ],
    [
      "vyvygoorrvovgyovgobroovvvbrggbgbrryrvvbogg",
      "rrrrrrrvvvvvvvvvvbbbbbggggggggyyyyoooooooo",
    ],
    [
      "brbrbbobyogyvbgybvoyvvobyyobrybyvgo",
      "rrrvvvvvbbbbbbbbbbgggyyyyyyyyoooooo",
    ],
    [
      "bggyrrybrvrbvygovyvrbvrvbbgyrbororyogbrrrbov",
      "rrrrrrrrrrrrvvvvvvvbbbbbbbbbgggggyyyyyyooooo",
    ],
    ["bvvvvrroyyrgbyrygvgvggyooororggbo", "rrrrrrvvvvvvbbbgggggggyyyyyoooooo"],
    [
      "brrygbrvgvrbvogygbyboorrryovbrbyrgbboyyroro",
      "rrrrrrrrrrrvvvvbbbbbbbbbgggggyyyyyyyooooooo",
    ],
    [
      "yvrvorbgrgoooyvyygrogvyrrvyyvrrgvgvyrygvrgoyo",
      "rrrrrrrrrrvvvvvvvvvbggggggggyyyyyyyyyyooooooo",
    ],
    ["bovobvvbbvovgovggggvrrgbbvov", "rrvvvvvvvvvbbbbbbggggggooooo"],
    ["gvrrryvvgrbbgvrooygvyvvvybyv", "rrrrrvvvvvvvvvbbbggggyyyyyoo"],
    ["boobroobggovgvgrobyvorvo", "rrrvvvvbbbbggggyoooooooo"],
    ["ygygboyyyorrvoyybryy", "rrrvbbggyyyyyyyyyooo"],
    ["bgvyrbvyborrgyogggbbygr", "rrrrvvbbbbbggggggyyyyoo"],
    [
      "yorogygggoryyogvgvyorygoyvrroobbroyogyggrvbgvoy",
      "rrrrrrrvvvvvbbbgggggggggggyyyyyyyyyyooooooooooo",
    ],
    ["rrvggrbrorbygoryvvrygo", "rrrrrrrvvvbbggggyyyooo"],
    [
      "gvybrbvbgybbobyvggvyoobbbgvvvrrbvrrbr",
      "rrrrrrvvvvvvvvbbbbbbbbbbbgggggyyyyooo",
    ],
  ])('should rearrange "%s" into "%s"', (input, expected) => {
    expect(rearrangeRobotInputForLongestDistance(input)).toBe(expected);
  });
});
