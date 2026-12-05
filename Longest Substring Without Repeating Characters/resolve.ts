// Runtime -> 902ms, Beats -> 15%
// Memory -> 72MB, Beats -> 17%

const testCase1 = "abcabcbb";
const testCase2 = "bbbbb";
const testCase3 = "pwwkew";

function lengthOfLongestSubstring(s: string): number {
  // Create a map to store each character
  const lettersMap: Map<string, number> = new Map();
  let result: number = 0

  // Loop through the string to check each character
  // If a repetition occurs, move i back to next character after the repeated char
  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (lettersMap.has(char)) {
      i = lettersMap.get(char) as number;

      // Erase the entire array to start a new count from the next char position after the repeated char
      lettersMap.clear();
    } else {
      lettersMap.set(char, i);

      // If the map's size is greater than result, then store its value in result
      if (lettersMap.size > result) {
        result = lettersMap.size;
      }
    }
  }

  console.log(result);

  return result;
};

lengthOfLongestSubstring(testCase1);