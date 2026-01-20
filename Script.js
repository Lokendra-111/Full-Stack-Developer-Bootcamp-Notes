                                     
/*-------------------------------------console.log()-------------------------------------*/
/*                                       
is a function in JavaScript that is used to print any kind of variables defined before 
in it or to just print any message that needs to be displayed to the user.
example:
console.log("Hello, World!");
console.log(42);
console.log(true);
*/
                       
/*-------------------------------------variables-------------------------------------*/
/*
A variable is a named placeholder that holds data or information. In simpler terms, variables are used to store 
values that can be used and manipulated throughout your code. Think of variables as containers that 
hold different types of data, such as text, numbers, or even more complex structures.

example:
let message = "Hello, World!";
let count = 42;
let isActive = true;
*/

/*-------------------------------------var,let,const-------------------------------------*/
/*
In JavaScript, var, let, and const are used to declare variables, but they have different characteristics:
var: Function-scoped or global-scoped variables. Can be redeclared and reassigned.
let: Block-scoped variables. Can be reassigned but not redeclared.
const: Block-scoped variables. Cannot be reassigned or redeclared.
example:
var x = 10;
let y = 20;
const z = 30;

/*-------------------------------------data types-------------------------------------*/
/*
JavaScript has several data types, including:
- Primitive types: string, number, boolean, null, undefined, symbol, bigint
- Complex types: object, array, function
Each data type serves a specific purpose and is used to represent different kinds of values in your code.
example:
let name = "Alice"; // string
let age = 30; // number
let isStudent = false; // boolean
let person = { name: "Bob", age: 25 }; // object
let numbers = [1, 2, 3, 4, 5]; // array
function greet() { console.log("Hello!"); } // function
*/


/*-------------------------------------operators-------------------------------------*/
/*
Operators are special symbols or keywords in JavaScript that perform operations on values and variables. 
They can be categorized into several types:
- Arithmetic operators: +, -, *, /, %, ++, --
- Assignment operators: =, +=, -=, *=, /=
- Comparison operators: ==, ===, !=, !==, >, <, >=, <=
- Logical operators: &&, ||, !
- Bitwise operators: &, |, ^, ~, <<, >>, >>>
- Ternary operator: ? :
example:
let a = 10;
let b = 5;
let sum = a + b; // Arithmetic
let isEqual = (a === b); // Comparison
let isAdult = (age >= 18) ? true : false; // Ternary
*/  
/*-------------------------------------functions-------------------------------------*/
/*
A function is a reusable block of code that performs a specific task. Functions can take input parameters,
process them, and return an output value. They help organize code, improve readability, and promote code reuse.
example:
function greet(name) {
    return "Hello, " + name + "!";
}
let message = greet("Alice");
console.log(message); // Output: Hello, Alice!
*/
/*-------------------------------------arrays-------------------------------------*/
/*
An array is a special variable that can hold multiple values at once. It is a collection of items, 
which can be of different data types, stored in a single variable. Arrays are ordered, meaning that
each item has a specific index that can be used to access it.
example:
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]); // Output: apple
console.log(fruits.length); // Output: 3
*/
/*-------------------------------------concatenation and template literals-------------------------------------*/
/*
Concatenation is the process of combining two or more strings together using the + operator. 
Template literals, introduced in ES6, provide an easier way to create strings that include variables and expressions.
example:
let name = "Alice";
let age = 30;
// Concatenation
let message1 = "My name is " + name + " and I am " + age + " years old.";
// Template Literals
let message2 = `My name is ${name} and I am ${age} years old.`;
console.log(message1);
console.log(message2);
*/
/*-------------------------------------comments-------------------------------------*/
/*
Comments are used to explain and document code. They are ignored by the JavaScript engine and do not affect the execution of the code.
There are two types of comments in JavaScript:
- Single-line comments: Start with // and continue to the end of the line.
- Multi-line comments: Start with /* and end with * / (without the space).
example:
// This is a single-line comment
/*
This is a 
multi-line comment
* /
*/
/*-------------------------------------type conversion-------------------------------------*/
/*
Type conversion is the process of converting a value from one data type to another. JavaScript performs type conversion automatically in 
certain situations (implicit conversion),but you can also perform type conversion manually (explicit conversion) using built-in functions.
example:
let num = "42"; // string
let convertedNum = Number(num); // explicit conversion to number

let str = 100; // number
let convertedStr = String(str); // explicit conversion to string
let bool = 1; // number
let convertedBool = Boolean(bool); // explicit conversion to boolean
*/
/*-------------------------------------comparison operator-------------------------------------*/
/*
Comparison operators are used to compare two values and return a boolean result (true or false).
example:
let a = 10;
let b = 5;
console.log(a > b); // true
console.log(a == b); // false
console.log(a != b); // true
*/
/*-------------------------------------if-else statement-------------------------------------*/
/*
The if-else statement is a conditional statement that allows you to execute different blocks of code based on whether a specified condition is true or false.
example:
let age = 18;
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}*/
/*-------------------------------------ternary operator-------------------------------------*/
/*
The ternary operator is a shorthand way of writing an if-else statement.
example:
let age = 18;
let isAdult = (age >= 18) ? true : false;
console.log(isAdult); // true
*/
/*-------------------------------------logical operators-------------------------------------*/
/*
Logical operators are used to combine multiple conditions and return a boolean result (true or false).
example:
let a = 10;
let b = 5;
console.log(a > b && a < 20); // true
console.log(a > b || a < 5); // true
console.log(!(a > b)); // false
*/
/*-------------------------------------JavaScript Nullish Coalescing-------------------------------------*/
/*
The nullish coalescing operator (??) is used to provide a default value when dealing with null or undefined values.
example:
let name = null;
let defaultName = "Guest";
let finalName = name ?? defaultName;
console.log(finalName); // Output: Guest
*/