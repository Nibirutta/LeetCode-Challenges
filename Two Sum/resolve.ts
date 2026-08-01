// Runtime -> 2ms, Beats -> 73%
// Memory -> 58.73mb, Beats -> 11%

const nums: number[] = [2, 7, 11, 15];
const target: number = 9;

function twoSum(nums: number[], target: number): number[] {
  // I opted to create a map to store the array numbers.
  // This way, I can retrieve the number's position in the array by searching for the number itself.
  const numsMap = new Map();
  const result: number[] = [];

  // I do a single pass through the array, meaning the search complexity is O(n).
  nums.forEach((num, index) => {
    // Checking the difference needed to reach the target number
    const rest = target - num;

    // If the required value to reach the target is already in the map,
    // store the position of that required number and the current number's position in the result.
    if (numsMap.has(rest)) {
      result.push(numsMap.get(rest), index);
    }

    // Add the current number to the map, storing its index in the array as the value
    numsMap.set(num, index);
  });

  console.log(result);

  return result;
};

twoSum(nums, target);