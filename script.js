// Problem 1: Create an Array of Fruits
const fruitArray = ["apple" , "banana" , "mango"];
console.log(fruitArray);

// Problem 2: Create an Array Using Constructor
const array1 = new Array(10 , 20 , 30);
console.log(array1)

//  Problem 3: Access Elements by Index
const stationaryArray = ["pen" , "pencil" , "eraser"];
console.log(stationaryArray[0])
console.log(stationaryArray[1])
console.log(stationaryArray[2])

//  Problem 4: Manually Add Element to End
const colorArray = ["red" , "blue"];
colorArray.push("green");
console.log(colorArray);

// Problem 5: Update Array Value
const students = ["Ali", "Sara", "Bilal", "Zain", "Areeba"];
students[2] = "Omar";
console.log(students);

//  Problem 6: Replace First and Last Elements
const replaceArray =  ["start", "middle", "end"];
replaceArray[0] = "first";
replaceArray[2] = "last";
console.log(replaceArray)

// Problem 7: Create Empty Array and Add 3 Items
const citiesArray = [];
citiesArray.splice(0 , 0 , "karachi" , "lahore" , "hyderabad");
console.log(citiesArray)