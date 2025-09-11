// lowest in number in array

let numbers = [5, 3, 9, 1, 5, 6, 2, 8, 4, 7];

let lowest = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (lowest < numbers[i]) {
    lowest = numbers[i];
  }
}

console.log(lowest);

// using Math.min() method
console.log(Math.min(...numbers));