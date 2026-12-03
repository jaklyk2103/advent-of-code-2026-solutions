const LONGEST_DISTANCE_ORDER = "rvbgyo";

export function rearrangeRobotInputForLongestDistance(input: string) {
  return Array.from(input.trim())
    .sort((characterA, characterB) => {
      return (
        LONGEST_DISTANCE_ORDER.indexOf(characterA) -
        LONGEST_DISTANCE_ORDER.indexOf(characterB)
      );
    })
    .join("");
}
