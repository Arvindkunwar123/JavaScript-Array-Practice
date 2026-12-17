// Q1. Create and Display an Array
{
let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
}
// Q2. Access Array Elements
{
let numbers = [10, 20, 30, 40, 50, 60];

console.log("First Element:", numbers[0]);

console.log("Third Element:", numbers[2]);

console.log("Last Element:", numbers[numbers.length - 1]);
}

// Q3. Modify an Array Element
{
let numbers = [10, 20, 30, 40, 50];

numbers[1] = 100;
numbers[3] = 400;

console.log(numbers);
}
// Q4. Find An Array of Length
{
  let numbers = [5, 10, 15, 20, 25, 30];

console.log("Length =",numbers.length);
}
// Q5: Print Array in Reverse Order
{
  let number = [10,20,30,40,50];
  for(let i = number.length - 1; i >= 0; i--){
     console.log(number[i]);
  }
}
//Q6: Sum of Array Elements
{
  let numbers = [10, 20, 30, 40, 50];

let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

console.log("Sum =", sum);
}
//Q7: Find the Largest Element
{
  let numbers = [25,10,85,40,60];
  let largest = numbers[0];
  for(let i = 1; i < numbers.length; i++){
    if (numbers[i] > largest){
      largest = numbers[i];
    }
  }
  console.log("Largest =", largest);
}
//Q8: Find the Smallest Element
{
  let numbers = [45, 12, 78, 5, 30];

let smallest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }
}
console.log("Smallest =", smallest);
}
//Q9: Count Even and Odd Numbers
{
  let numbers = [10, 15, 20, 25, 30, 35, 40];

let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        evenCount++;
    } else {
        oddCount++;
    }
}
console.log("Even numbers:", evenCount);
console.log("Odd numbers:", oddCount);
}
//Q10: Search an Element in an Array
{
  let numbers = [10, 20, 30, 40, 50];

let search = 30;
let found = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === search) {
        found = true;
        break;
    }
}
if (found) {
    console.log(search + " Found");
} else {
    console.log(search + " Not Found");
}
}

//Q11: Count Positive, Negative and Zero
{
  let numbers = [10, -5, 0, 20, -15, 0, 30]
  let Positive = 0;
  let Negative = 0;
  let Zero = 0;
  for(let i = 0; i < numbers.length; i++){
    if(numbers[i] > 0){
      Positive++;
    } else if(numbers[i] < 0){
      Negative++;
    } else{
      Zero;
    }
  }
  console.log("Positive numbers =", Positive);
  console.log("Negative numbers =", Negative);
  console.log("Zero", Zero);
  
}

//Q12: Copy an Array Without Spread or Slice
{
  let numbers = [10, 20, 30, 40, 50];

let copy = [];

for (let i = 0; i < numbers.length; i++) {
    copy[i] = numbers[i];
}
console.log("Original Array:", numbers);
console.log("Copied Array:", copy);
}

//Q13. Using for...of Loop
{
  let numbers = [10,20,30,40,50];
  for(let value of numbers){
    console.log(value);
  }
}

//Q14. Using for...in Loop
{
  let numbers = [10,20,30,40,50];
  for(let index in numbers){
    console.log(index);
  }
}

//Q15. Using forEach() Method
{
  let arr = [10,20,30,40,50];
  arr.forEach(function(value){
    console.log(value);
  });
}
//Q16. forEach() with Index and Value
{
  let fruits = ["Apple","Mango", "orange" ];
  fruits.forEach(function(value,index){
    console.log(index, value);
  });
}
//Q17. Sum of Array Elements Using forEach()
{
  let numbers = [10, 20, 30, 40];

let sum = 0;

numbers.forEach(function(value) {
    sum = sum + value;
});
console.log("Sum =", sum);
}
//Q18. push() Method
{
  let fruits = ["Apple", "Mango"];
  fruits.push("Banana");
  console.log(fruits);
  
}
//Q19. pop() Method
{
let fruits = ["Apple", "Mango", "Orange"];

let result = fruits.pop();

console.log(fruits);
console.log(result);
}
//Q20. unshift() Method
{
let fruits = ["Mango", "Orange"];

let result = fruits.unshift("Apple");
console.log(fruits);
console.log(result);
}
//Q21. shift() Method
{
let fruits = ["Apple", "Mango", "Orange"];
let result = fruits.shift();
console.log(fruits);
console.log(result);
}
//Q22. splice() se element insert karna
{
let numbers = [10, 20, 30, 40, 50];
numbers.splice(2, 0, 100);
console.log(numbers);
}
//Q23. Remove Elements Using splice()
{
let numbers = [10, 20, 30, 40, 50, 60];
numbers.splice(1, 2);
console.log(numbers);
}
//Q24. Replace Elements Using splice()
{
let numbers = [10, 20, 30, 40, 50];
numbers.splice(1, 2, 100, 200);
console.log(numbers);
}
//Q25. Sort Numbers in Ascending Order
{
let numbers = [50, 10, 40, 20, 30];
numbers.sort((a, b) => a - b);
console.log(numbers);
}
//Q26. Sort Numbers in Descending Order
{
let numbers = [15, 50, 10, 40, 30];
numbers.sort((a, b) => b - a);
console.log(numbers);
}
//Q27. Reverse an Array Using reverse()
{
let numbers = [10, 20, 30, 40, 50];
numbers.reverse();
console.log(numbers);
}
//Q28. Extract Elements Using slice()
{
let numbers = [10, 20, 30, 40, 50, 60];
let result = numbers.slice(1, 3);
console.log(result);
console.log(numbers);
}
//Q29. Extract Last Three Elements
{
let numbers = [10, 20, 30, 40, 50, 60];
let result = numbers.slice(-3);
console.log(result);
}
//Q30. Merge Arrays Using concat()
{
 let arr1 = [10, 20, 30];
let arr2 = [40, 50, 60];
let result = arr1.concat(arr2);
console.log(result);
console.log(arr1);
}
//Q31. Find an Element Using find()
{
  let numbers = [10,20,30,40,50];
  let result = numbers.find((num)=>num>25)
  console.log(result);
  
}
//Q32. Filter Even Numbers
{
let numbers = [10, 15, 20, 25, 30, 35, 40];
let result = numbers.filter((num) => num % 2 === 0);
console.log(result);
}
//Q33. Filter Numbers Greater Than 50
{
let numbers = [20, 45, 60, 75, 30, 90, 40];
let result = numbers.filter((num) => num > 50);
console.log(result);
}
//Q34. Create a new array using map()
{
let numbers = [2, 3, 4, 5, 6];
let result = numbers.map((i) => i * i);
console.log(result);
}
//Q35. map() se numbers ko strings mein convert karo
{
let numbers = [10, 20, 30, 40];
let result = numbers.map((num) => String(num));
console.log(result);
}
//Q36.Use reduce() to calculate sum
{
let numbers = [10, 20, 30, 40];
let result = numbers.reduce((total, num) => total + num, 0);
console.log(result);
}
//Q37. Array.isArray()
{
 let arr = [10, 20, 30];
console.log(Array.isArray(arr));
console.log(Array.isArray("Hello"));
}
//Q38.Array.of()
{
let result = Array.of(5);
console.log(result);
console.log(result.length);
}
//Q39. Array.from()
{
let result = Array.from("HELLO");
console.log(result);
console.log(result.length);
}
//Q40. Array.from() with numbers
{
let result = Array.from([1, 2, 3, 4], (num) => num * 2);
console.log(result);
}
// Q41. Array(5) vs Array.of(5)
{
let a = Array(5);
let b = Array.of(5);
console.log(a.length);
console.log(b.length);
console.log(b[0]);
}
//Q42. flat() method
{
let numbers = [1, 2, [3, 4], 5, [6, 7]];
let result = numbers.flat();
console.log(result);
}
//Q43. Deeply nested array using flat()
{
let numbers = [1, [2, [3, 4]], 5];
let result = numbers.flat();
console.log(result);
}
//Q44. Copy an Array Using Spread
{
let numbers = [10, 20, 30, 40];
let copiedArray = [...numbers];
console.log("Original Array:", numbers);
console.log("Copied Array:", copiedArray);
}
//Q45. Merge Arrays Using Spread
{
let arr1 = [10, 20];
let arr2 = [30, 40];
let arr3 = [50, 60];
let result = [...arr1, ...arr2, ...arr3];
console.log(result);
}
//Q46. Add Elements Using Spread
{
let numbers = [10, 20, 30, 40, 50];
let result = [5, ...numbers, 60];
console.log(result);
}
//Q47. Find Maximum Using Spread
{
let numbers = [25, 85, 10, 45, 60];
let maximum = Math.max(...numbers);
console.log("Maximum:", maximum);
}
//Q48. Find Minimum Using Spread
{
let numbers = [25, 85, 10, 45, 60];
let minimum = Math.min(...numbers);
console.log("Minimum:", minimum);
}
//Q49. Pass Array Elements as Function Arguments
{
let numbers = [10, 20, 30];
function calculateSum(a, b, c) {
    console.log("Sum:", a + b + c);
}
calculateSum(...numbers);
}
//Q50. Use Rest Parameters
{
function calculateSum(...numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }

    console.log("Sum:", sum);
}
calculateSum(10, 20, 30, 40, 50);
}
//Q51. Find Average Using Rest Parameters
{
function calculateAverage(...numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    let average = sum / numbers.length;

    console.log("Average:", average);
}

calculateAverage(10, 20, 30, 40, 50);
}
//Q52. Separate First Element and Remaining Elements
{
let numbers = [10, 20, 30, 40, 50];
let [first, ...remaining] = numbers;
console.log("First Element:", first);
console.log("Remaining Elements:", remaining);
}
//Q53. Combine Two Arrays Without Modifying Them
{
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log("Array 1:", arr1);
console.log("Array 2:", arr2);
console.log("Merged Array:", merged);
}
//Q54. Print a 2D Array
{
  let arr = [ [10, 20, 30],[40, 50, 60],[70, 80, 90]];

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
        console.log(arr[i][j]);
    }
}
}
//Q55.
let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

console.log(arr[1][2]);
console.log(arr[2][0]);
//Q56. Calculate Sum of All Elements in a 2D Array
{
  let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
        sum = sum + arr[i][j];
    }
}

console.log("Total Sum:", sum);
}
//Q57. Calculate Sum of Each Row
{
  let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
for (let i = 0; i < arr.length; i++) {
    let sum = 0;

    for (let j = 0; j < arr[i].length; j++) {
        sum = sum + arr[i][j];
    }

    console.log("Row", i + 1, "Sum:", sum);
}
}
//Q58. Calculate Sum of Each Column
{
  let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
for (let j = 0; j < arr[0].length; j++) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i][j];
    }

    console.log("Column", j + 1, "Sum:", sum);
}
}
//Q59. Find Largest Element in a 2D Array
{
  let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
let largest = arr[0][0];

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {

        if (arr[i][j] > largest) {
            largest = arr[i][j];
        }

    }
}

console.log("Largest Element:", largest);
}
//Q60. Sum of Main Diagonal Elements
{
  let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i][i];
}

console.log("Diagonal Sum:", sum);
}
//Q61. Transpose a Matrix
{
  let arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let transpose = [];

for (let i = 0; i < arr[0].length; i++) {
    let row = [];

    for (let j = 0; j < arr.length; j++) {
        row.push(arr[j][i]);
    }

    transpose.push(row);
}

console.log(transpose);
}
//Q62. Add Two Matrices
{
  let arr1 = [
    [1, 2],
    [3, 4]
];

let arr2 = [
    [5, 6],
    [7, 8]
];
let result = [];

for (let i = 0; i < arr1.length; i++) {
    let row = [];

    for (let j = 0; j < arr1[i].length; j++) {
        row.push(arr1[i][j] + arr2[i][j]);
    }

    result.push(row);
}

console.log(result);
}
//Q63. Remove Duplicate Elements
{
  let arr = [10, 20, 10, 30, 20, 40, 30, 50];

let unique = [];

for (let i = 0; i < arr.length; i++) {

    if (!unique.includes(arr[i])) {
        unique.push(arr[i]);
    }
}

console.log(unique);
}
//Q64. Find the Second Largest Element
{
  let arr = [10, 50, 30, 80, 40, 80, 60];

let largest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > largest) {
        secondLargest = largest;
        largest = arr[i];
    }
    else if (arr[i] > secondLargest && arr[i] < largest) {
        secondLargest = arr[i];
    }

}

console.log("Second Largest:", secondLargest);
}
//Q65 – Find the Second Smallest Element
{
  let arr = [50, 10, 30, 20, 40, 10];

let smallest = Infinity;
let secondSmallest = Infinity;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] < smallest) {
        secondSmallest = smallest;
        smallest = arr[i];
    }
    else if (arr[i] > smallest && arr[i] < secondSmallest) {
        secondSmallest = arr[i];
    }
}

console.log("Second Smallest:", secondSmallest);
}
//Q66. Move All Zeros to the End
{
  let arr = [0, 10, 0, 20, 30, 0, 40];

let result = [];

// Step 1: Push all non-zero elements
for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
        result.push(arr[i]);
    }
}

// Step 2: Add zeros at the end
while (result.length < arr.length) {
    result.push(0);
}

console.log(result);
}
//Q67. Count Frequency of Each Element
{
  let arr = [10, 20, 10, 30, 20, 10, 40];

let frequency = {};

for (let i = 0; i < arr.length; i++) {

    let num = arr[i];

    if (frequency[num]) {
        frequency[num]++;
    } else {
        frequency[num] = 1;
    }
}

for (let key in frequency) {
    console.log(key + ": " + frequency[key]);
}
}
//Q68. Find Common Elements Between Two Arrays
{
  let arr1 = [10, 20, 30, 40, 50];
let arr2 = [30, 40, 50, 60, 70];

let common = [];

for (let i = 0; i < arr1.length; i++) {

    for (let j = 0; j < arr2.length; j++) {

        if (arr1[i] === arr2[j]) {

            if (!common.includes(arr1[i])) {
                common.push(arr1[i]);
            }

            break;
        }
    }
}

console.log(common);
}
//Q69. Merge and Sort Two Arrays
{
  let arr1 = [50, 10, 30];
let arr2 = [40, 20, 60];

// Step 1: Merge both arrays
let result = [];

for (let i = 0; i < arr1.length; i++) {
    result.push(arr1[i]);
}

for (let i = 0; i < arr2.length; i++) {
    result.push(arr2[i]);
}

// Step 2: Sort in ascending order
result.sort((a, b) => a - b);

console.log(result);
}
//Q70. Rotate an Array to the Left
{
let arr = [10, 20, 30, 40, 50];

let first = arr[0];

for (let i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
}

arr[arr.length - 1] = first;

console.log(arr);
}
//Q71. Rotate an Array to the Right
{
let arr = [10, 20, 30, 40, 50];

let last = arr[arr.length - 1];

for (let i = arr.length - 1; i > 0; i--) {
    arr[i] = arr[i - 1];
}

arr[0] = last;

console.log(arr);
}
//Q72. Separate Even and Odd Numbers
{
  let arr = [10, 15, 20, 25, 30, 35, 40];

let even = [];
let odd = [];

for (let i = 0; i < arr.length; i++) {

    if (arr[i] % 2 === 0) {
        even.push(arr[i]);
    } else {
        odd.push(arr[i]);
    }
}

console.log("Even Numbers:", even);
console.log("Odd Numbers:", odd);
}
//Q73. Find a Pair Whose Sum Matches a Target
{
  let arr = [10, 20, 30, 40, 50];
let target = 70;

let found = false;

for (let i = 0; i < arr.length; i++) {

    for (let j = i + 1; j < arr.length; j++) {

        if (arr[i] + arr[j] === target) {
            console.log("Pair Found:", arr[i], arr[j]);
            console.log("Sum:", arr[i] + arr[j]);

            found = true;
            break;
        }
    }

    if (found) {
        break;
    }
}

if (!found) {
    console.log("Pair Not Found");
}
}
//Q74. Compare Two Arrays
{
  let arr1 = [10, 20, 30, 40];
let arr2 = [10, 20, 30, 40];

let isEqual = true;

// First check array lengths
if (arr1.length !== arr2.length) {
    isEqual = false;
} else {

    // Compare elements one by one
    for (let i = 0; i < arr1.length; i++) {

        if (arr1[i] !== arr2[i]) {
            isEqual = false;
            break;
        }
    }
}

if (isEqual) {
    console.log("Both Arrays Are Equal");
} else {
    console.log("Arrays Are Not Equal");
}
}
//Q75. Flatten a Nested Array Without flat()
{
  let arr = [10, [20, 30], [40, [50, 60]]];

let result = [];

function flattenArray(array) {

    for (let i = 0; i < array.length; i++) {

        if (Array.isArray(array[i])) {
            flattenArray(array[i]);
        } else {
            result.push(array[i]);
        }
    }
}

flattenArray(arr);

console.log(result);
}
//Q76. Student Marks Management System
{
  let marks = [85, 35, 90, 65, 40];

let total = 0;
let highest = marks[0];
let lowest = marks[0];
let passed = 0;
let above80 = [];

// Loop through marks
for (let i = 0; i < marks.length; i++) {

    // 1. Total marks
    total = total + marks[i];

    // 2. Highest marks
    if (marks[i] > highest) {
        highest = marks[i];
    }

    // 3. Lowest marks
    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    // 4. Count passed students
    if (marks[i] >= 40) {
        passed++;
    }

    // 5. Marks greater than 80
    if (marks[i] > 80) {
        above80.push(marks[i]);
    }
}

// 6. Average marks
let average = total / marks.length;

// Print results
console.log("Total Marks:", total);
console.log("Average Marks:", average);
console.log("Highest Marks:", highest);
console.log("Lowest Marks:", lowest);
console.log("Passed Students:", passed);
console.log("Marks Above 80:", above80);
}