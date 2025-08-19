let numbers = [19, 78, 47, 90, 14, 56, 27];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    sum = sum + numbers[i];
    console.log("tegsh too", numbers[i]);
  }
}
console.log(sum);
