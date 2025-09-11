let arr = [1, 2, 3, 4, 5, 6];

function rotateArray(arr, n) {
  const len = arr.length;
  n = n % len;
  return arr.slice(n).concat(arr.slice(0, n));
}

console.log(rotateArray(arr, 2));
