let arr = [1, 2, 3, 4, 5, 6, 7, 8];

function arrays(arr, size) {
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size).sort((a, b) => b - a));
  }
  return result;
}

console.log(arrays(arr, 3));
