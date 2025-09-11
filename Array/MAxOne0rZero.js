// Maximum consecutive one’s (or zeros) in a binary array
function consequenceArr(arr) {
  let count = 1;
  let maxCount = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) {
      count += 1;
    } else {
      maxCount = Math.max(maxCount, count);
      count = 1;
    }
  }
  return { maxCount, count }
}

let arr = [0, 1, 0, 1, 1, 1, 1]
let result = consequenceArr(arr);