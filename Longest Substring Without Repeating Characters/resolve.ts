// Runtime -> 31ms, Beats -> 93% - RUNTIME OPTIMIZED
// Memory -> 68MB, Beats -> 37%

const testCase1 = "abcabcbb";
const testCase2 = "bbbbb";
const testCase3 = "pwwkew";

function lengthOfLongestSubstring(s: string): number {
  // Create a map to store each character and its position
  const charMap: Map<string, number> = new Map();

  // Create a left pointer to slide through the string
  let left: number = 0;
  let result: number = 0;

  // Loop through the string and check for repeated characters
  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    
    // If a repetition occurs, move the left pointer to the position right after the repeated character
    if (charMap.has(char)) {
      const foundCharPosition = charMap.get(char);

      if (foundCharPosition !== undefined) {
        // The left pointer cannot move back to a previous position.
        // Because of that, use Math.max to get the greater value
        left = Math.max(left, foundCharPosition + 1);
      }
    }

    // There is no longer a need to clear the map. 
    // Just update the character's position if it is already stored.
    charMap.set(char, right);

    // Store only the length of the longest substring found so far
    result = Math.max(result, right - left + 1);
  }

  return result;
};

lengthOfLongestSubstring(testCase1);