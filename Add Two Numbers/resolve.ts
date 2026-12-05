// Runtime -> 2ms, Beats -> 91%
// Memory -> 62.30MB, Beats -> 47%

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = (val === undefined ? 0 : val);
    this.next = (next === undefined ? null : next);
  }
}

const fln3 = new ListNode(3);
const fln2 = new ListNode(4, fln3);
const fln1 = new ListNode(2, fln2);

const sln3 = new ListNode(4);
const sln2 = new ListNode(6, sln3);
const sln1 = new ListNode(5, sln2);

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  // I decided to extract this logic into a helper function to use a recursive approach.
  const head = sumList(l1, l2, null);

  return head;
}

function sumList(l1: ListNode | null, l2: ListNode | null, prev: ListNode | null, rest: number = 0): ListNode | null {
  // Check if there are any remaining values to process. If so, proceed with creating a new node.
  if (l1 || l2 || rest > 0) {
    // Get the non-null values and add them together along with the carry.
    const sum = (l1?.val ? l1.val : 0) + (l2?.val ? l2.val : 0) + rest;
    // If the sum is 10 or greater, get the remainder and set the carry to 1.
    const quo = sum >= 10 ? sum % 10 : sum;
    rest = sum >= 10 ? 1 : 0;

    // Create a new node with this value.
    // If there is a previous node, link it to this new one.
    const newNode: ListNode = new ListNode(quo);
    if (prev) prev.next = newNode;

    // Recursively call the function for the next nodes, passing the carry so it can be used in the next operation
    sumList(l1?.next ? l1.next : null, l2?.next ? l2.next : null, newNode, rest);

    // Since this function is recursive, only the head node is returned to the main function.
    return newNode;
  } else {
    return null;
  }
}

addTwoNumbers(fln1, sln1);
