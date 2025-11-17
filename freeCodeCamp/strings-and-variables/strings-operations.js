// indexing
let greeting= "Hello";
console.log(greeting.length); //5
console.log(greeting[0]); //H
console.log(greeting[greeting.length-1]); //last character o

// Temperate literals
let person="Alice";
let age=22;
let message=`Hello ${person} and age ${age}`; //add variables in strings
console.log(message);

let str=`This 
is 
a multiline
string`
console.log(str)

//indexOf() --case sensitive
let sentence = "JavaScript is awesome!";
let position = sentence.indexOf("awesome!");
console.log(position); // 14