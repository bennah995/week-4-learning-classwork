// function square() {
//   let result = 4 * 4;
//   return result;
// }

// console.log(square());


// // gets the square of any number
// function squareS(num) {
//   return num**2;
// }

// let num = Number(prompt("Enter a number: "));
// console.log(squareS(num));

// // funtion to return sum of any two numbers
// function Summation(num1, num2){
//   return num1 + num2;
// }

// let num1 = Number(prompt("Enter the first number: "));
// let num2 = Number(prompt("Enter the second number: "));

// console.log(Summation(num1, num2));

// // an arrow funtion that retuens the square of a number
// let square = (num) => {
//   return num**2;
// }

// let num = Number(prompt("Enter a number: "));
// console.log(square(num));

// write a funvtion that returns even number from the list below
let numbers = [45, 23, 78, 12, 90, 59];

function getEven(nums){
  let evenNum = [];

  for (let numLoop = 0; numLoop < nums.length; numLoop++){
    if(nums[numLoop] % 2 === 0){
      evenNum.push(nums[numLoop]);
    }
  }

  return evenNum;
}

console.log(getEven(numbers));