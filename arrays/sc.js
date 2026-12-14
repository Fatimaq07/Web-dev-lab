/*  write a function sayHello() that prints "Hello javascript"*/

function sayHello(){
    console.log("Hello javascript");
}
sayHello(); 


/* create  a function add(a,b) that returns their sum and log the result */

function add(a,b){
    return a+b;

}
let ans = add(5,3);
console.log(ans);

// write a function with a default parameter name = "Guest" that prints "Hi <name>".

function greeting(guest){
    console.log(`Hi ${guest}`);
}
greeting("satvik");


// Use rest parameters to make a function that adds unlimited numbers.

function addUnlimited(...nums){
let sum = 0;
nums.forEach(function(val){
    sum = sum + val;
});
console.log(sum);
}

addUnlimited(1,2);

// create an IIFE that prints "I run instantly!".
(function(){
console.log("I run instantly!")
})();


// make a nested function where the inner one prints a variable from the outer one 

function parent(){
    let a = 12;
    function child(){

        console.log(a);
    }
    child();
}
parent();

// create an array of 5 fruits. Add one at the end and remove one from the beginning.
let arr = ['apple', 'banana', 'strawberry', 'cherry'];
arr.push("pear");
arr.unshift("orange");

// use a for loop to print all elements of an array
let arry = [1,2,3,4,5,6];
for(let i = 0; i<arr.length; i++){
    console.log(arr[i]);
}

// create an object person with keys name, age and city and print each key's value.

let obj = {
    name: "fatima",
    age: 25,
    city:"bhopal",
};

for(let key in obj){
    console.log(obj[key]);
}

// use setTimeout() to log " Time's up!" after 2 seconds.
setTimeout(function(){
    console.log("Time's up");
},2000);