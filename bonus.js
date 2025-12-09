function findKthPositive(arr, k) {
  for (let num of arr) {
    if (num <= k) {
      k++;
    } else {
      break;
    }
  }
  return k;
}
console.log(findKthPositive([2, 3, 4, 7, 11], 5)); // Output: 9

