// second lowest number in array
let sorted = numbers.sort((a, b) => a - b);
// console.log(sorted.length);
// console.log(sorted[sorted.length - 2]);

// Maximum product of a triplet (subsequence of size 3) in array
function maxTripletProduct(arr) {
  // for positive numbers sort the array in ascending order and find the product of the last three elements
  const sortedArr = arr.sort((a, b) => a - b);
  const n = sortedArr.length;

  // for positive numbers
  const maxProduct = sortedArr[n - 1] * sortedArr[n - 2] * sortedArr[n - 3];

  //for negative numbers
  const minProduct = sortedArr[0] * sortedArr[1] * sortedArr[n - 1];

  return maxProduct;
}

console.log(maxTripletProduct([5, 7, 2, 4, 9, 6, 1])); // 60 (2*3*5)