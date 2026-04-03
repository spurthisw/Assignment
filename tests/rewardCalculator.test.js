import { calculateRewardPoints } from "../src/utils/rewardCalculator";

test("Positive: amount = 120 gives 90 points", () => {
  expect(calculateRewardPoints(120)).toBe(90);
});

test("Positive: amount = 200 gives 250 points", () => {
  expect(calculateRewardPoints(200)).toBe(250);
});

test("Positive: fractional amount = 150.75", () => {
  expect(calculateRewardPoints(150.75)).toBe(151);
});

test("Negative: amount = 0 gives 0", () => {
  expect(calculateRewardPoints(0)).toBe(0);
});

test("Negative: amount below 50 gives 0", () => {
  expect(calculateRewardPoints(49)).toBe(0);
});

test("Negative: amount = 50 gives 0", () => {
  expect(calculateRewardPoints(50)).toBe(0);
});