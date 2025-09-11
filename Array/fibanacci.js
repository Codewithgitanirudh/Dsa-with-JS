// fibanacci sequence

let fib = [0, 1];

for (let value = 2; value <= 18; value++) {
  fib[value] = fib[value - 2] + fib[value - 1];
}

console.log(fib);