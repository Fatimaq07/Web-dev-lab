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

// Write a higher-order function runTwice(fn) that takes another function and executes it two times.

function runTwice(fn){
    fn();
    fn();
}
runTwice(function(){
    console.log("Hello");
});

// create one pure function that always returns the same output for given input, and one impure function using a global variable

function abcd(a,b){
console.log(a+b);
}

let global = 0;
function impure(a,b){
    global++;
    console.log(a + global);
}
impure(2);
impure(2);

// Write a function that uses object destructuring inside parameters to extract and print name and age.
function acd({name,age}){
    console.log(name,age);

}
acd({name:"harsh",age:27});

// demonstrate the difference between normal function and arrow function when used as object methods(this issue).

// this keyword - this ek aisa keyword hai jo ki dynamic hai iski value badal jati hai baar baar

let ob = {
    name: "harsh",
    fnc: function(){
        console.log(this);
    },
    fn2: ()=>{
        console.log(this);
    }
};
ob.fnc();
ob.fn2();

// given an array of numbers, use map() to create a new array where each number is squared.

let ar = [1,2,3,4,5];
let newarr = arr.map(function(val){
    return val * val;
});
console.log(newarr);

// Use filter() to get only even numbers from an array.
let a = [1,2,3,4,5,6,7,8,9];
let newa = a.filter(function(val){
    return val%2 !== 0;
});

// use reduce() to find the total salary from an array of  numbers [1000,2000,3000].
let salary = [1000,2040,3000];
let as = salary.reduce(function(acc,val){
    return acc+val;
},0)


// create an array of names and use some() and every() to test a condition(e.g., all names longer than 3 chars).

let names = ["avi","harsh","nishi","anvya","poki"];
let answ = names.some(function(val){
    return val.length>3;
})

// create an object user and test the behaviour of object.freeze() and object.seal() by adding/changing keys.

let user = {
    name: "gukesh",
    age : 28,
    email:"g@h.h",
};
Object.freeze(user);
user.age = 2;


// create a nested object(user -> address -> city) and access the city name inside it.
let oj = {
    user:{
        name:"harsh",
        address:{
            city:"bhopal",
        },
    },
    
};
let {city} = oj.user.address;