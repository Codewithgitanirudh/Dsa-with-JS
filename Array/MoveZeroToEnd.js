// simple array to sort
let arr = [1, 2, 0, 4, 3, 0, 5, 0];
const a = arr.filter((item) => item === 0);
const b = arr.filter((item) => item != 0);
const c = b.concat(a);
// console.log(c);

// first appraoch
let temp = new Array(arr.length);
let j = 0;

function sortZeroes(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      temp[j++] = arr[i];
    }
  }

  while (j < arr.length) {
    temp[j++] = 0;
  }

  for (let i = 0; i < arr.length; i++) {
    arr[i] = temp[i];
  }

  return arr;
}

// console.log(sortZeroes(arr));

// second approach

function secondSort(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[count++] = arr[i];
    }
  }

  while (count < arr.length) arr[count++] = 0;
  return arr;
}

console.log(secondSort(arr));

