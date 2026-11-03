# JavaScript Variables: var, let and const

In JavaScript, `var`, `let` and `const` are used to declare variables. They differ in terms of scope, redeclaration, reassignment and hoisting.

## 1. var

- `var` is function-scoped, which means it can be accessed anywhere inside the function in which it is declared.
- If declared outside a function, it becomes globally accessible.
- A global `var` declaration in a browser is added to the `window` object.
- We can redeclare a variable with the same name using `var` without getting an error.
- We can also reassign its value.
- `var` is hoisted and initialized with `undefined`.

Example:

```javascript
var a = 10;
var a = 20;  // Redeclaration allowed

a = 30;      // Reassignment allowed

console.log(a); // 30
```

**Function Scope:**

```javascript
function test() {
    var x = 10;
}

console.log(x); // ReferenceError
```

Here, `x` cannot be accessed outside the function because `var` is function-scoped.

## 2. let

- `let` is block-scoped, which means it can only be accessed inside the block `{ }` where it is declared.
- We cannot redeclare a variable with the same name in the same scope.
- We can reassign its value.
- `let` is hoisted, but it is not initialized with `undefined`.
- Accessing it before its declaration results in a ReferenceError.

Example:

```javascript
let a = 10;

// let a = 20; // Error: Cannot redeclare

a = 30; // Reassignment allowed

console.log(a); // 30
```

**Block Scope:**

```javascript
{
    let x = 10;
    console.log(x); // 10
}

console.log(x); // ReferenceError
```

Here, `x` can only be accessed inside the block.

## 3. const

- `const` is also block-scoped.
- We cannot redeclare a variable with the same name in the same scope.
- We cannot reassign its value.
- We must initialize a `const` variable at the time of declaration.
- `const` is hoisted but remains uninitialized until its declaration is executed.
- Accessing it before declaration results in a ReferenceError.

Example:

```javascript
const a = 10;

// const a = 20; // Error

// a = 30; // Error: Reassignment not allowed

console.log(a); // 10
```

**Important:** In the case of objects and arrays, `const` prevents reassignment of the variable, but their internal values can still be changed.

```javascript
const arr = [10, 20, 30];

arr.push(40); // Allowed

console.log(arr); // [10, 20, 30, 40]
```

## 4. Hoisting

Hoisting means JavaScript processes variable and function declarations before executing the code.

It makes declarations available in their scope before their actual declaration line, but the behaviour is different for `var`, `let` and `const`.

**Example with var:**

```javascript
console.log(a); // undefined

var a = 10;
```

JavaScript behaves approximately like this:

```javascript
var a;

console.log(a); // undefined

a = 10;
```

This happens because `var` is hoisted and initialized with `undefined`.

**Example with let and const:**

```javascript
console.log(a); // ReferenceError

let a = 10;
```

Here, the declaration is hoisted, but the variable cannot be accessed before its declaration is executed.

## 5. TDZ (Temporal Dead Zone)

TDZ stands for Temporal Dead Zone.

It is the time period between entering a scope and the point where a `let` or `const` variable is declared and initialized.

In simple words, JavaScript already knows that the variable exists, but it does not allow us to access it before its declaration.

**Example:**

```javascript
{
    // TDZ starts here

    console.log(a); // ReferenceError

    let a = 10;

    // TDZ ends here
}
```

Important points:
- TDZ applies to `let` and `const`.
- `var` does not have TDZ.
- Accessing a `let` or `const` variable inside its TDZ results in a ReferenceError.
- TDZ ends when the variable's declaration is executed.

## 6. Difference Between var, let and const

| Property | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration | Allowed | Not allowed in same scope | Not allowed in same scope |
| Reassignment | Allowed | Allowed | Not allowed |
| Hoisting | Yes | Yes | Yes |
| Initialized with undefined during hoisting | Yes | No | No |
| TDZ | No | Yes | Yes |
| Initialization required | No | No | Yes |

## 7. Important Terms to Remember

**Declaration:** Creating a variable.

```javascript
let a;
```

**Initialization:** Giving a variable its first value.

```javascript
let a = 10;
```

**Reassignment:** Changing the existing variable's value.

```javascript
let a = 10;
a = 20;
```

**Redeclaration:** Declaring the same variable again using the same declaration keyword in the same scope.

```javascript
var a = 10;
var a = 20;
```

## 8. Best Practice

- Use `const` by default when the variable's value does not need reassignment.
- Use `let` when the value needs to change.
- Avoid using `var` in modern JavaScript because of its function-scoping behaviour and redeclaration flexibility.

**Remember:**
- `var` = Function Scope
- `let` = Block Scope + Reassignment Allowed
- `const` = Block Scope + Reassignment Not Allowed
- Hoisting = Declarations are processed before execution.
- TDZ = Cannot access `let` and `const` before declaration.


# JavaScript Notes: Data Types, Operators, Control Flow & Loops

# 1. DATA TYPES IN JAVASCRIPT

Data types define what kind of value a variable can store.

JavaScript has two main categories of data types:

1. Primitive Data Types
2. Non-Primitive (Reference) Data Types

## 1.1 Primitive Data Types

Primitive values are simple values. When we copy a primitive value into another variable, we get an independent copy of that value.

There are 7 primitive data types in JavaScript:

1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. Symbol
7. BigInt

**1. String**

A string is a collection of characters wrapped inside quotes.

JavaScript supports three types of quotes:

- Single quotes: `' '`
- Double quotes: `" "`
- Backticks: `` ` ` ``

Example:

```javascript
let name = 'Fatima';
let city = "Pune";
let message = `Hello Fatima`;
```

Backticks are also used for template literals, where we can insert variables directly into a string.

```javascript
let name = "Fatima";

console.log(`Hello ${name}`);
```

Output: `Hello Fatima`

**2. Number**

The Number data type is used for both integers and decimal numbers.

```javascript
let age = 25;
let price = 99.50;
let marks = -10;
```

**3. Boolean**

Boolean has only two values:

- `true`
- `false`

It is mainly used in conditions and decision-making.

```javascript
let isLoggedIn = true;
let isAdmin = false;
```

**4. Null**

Null means intentionally empty or no value.

In simple words, we deliberately assign `null` when we don't want a variable to hold any value.

```javascript
let user = null;
```

Here, we intentionally assigned an empty value to `user`.

**5. Undefined**

Undefined means a variable has been declared but no value has been assigned to it.

JavaScript automatically gives it the value `undefined`.

```javascript
let age;

console.log(age); // undefined
```

**6. Symbol**

Symbol is used to create unique and immutable values.

Every Symbol is unique, even if we create two Symbols with the same description.

It is useful when working with libraries and objects because it helps avoid accidental property name conflicts.

Example:

```javascript
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2); // false
```

Here, both Symbols have the same description, but they are unique values.

**7. BigInt**

BigInt is used to store very large integers that cannot be safely represented by the normal Number data type.

We create a BigInt by adding `n` at the end of a number.

```javascript
let num = 123456789012345678901234567890n;

console.log(num);
```

## 1.2 Non-Primitive (Reference) Data Types

Reference values include objects and other object-based structures.

When we copy a reference value, we copy the reference, not the actual object. Both variables can point to the same object in memory.

Main examples:

1. Objects
2. Arrays
3. Functions

**1. Object**

An object stores data in key-value pairs.

```javascript
let user = {
    name: "Fatima",
    age: 25
};
```

**2. Array**

An array is used to store multiple values in a single variable.

```javascript
let numbers = [10, 20, 30, 40];
```

**3. Function**

A function is a reusable block of code that performs a particular task.

```javascript
function greet() {
    console.log("Hello");
}
```

**Primitive vs Reference:**

```javascript
// Primitive
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20

// Reference
let obj1 = { name: "Fatima" };
let obj2 = obj1;

obj2.name = "Sara";

console.log(obj1.name); // Sara
console.log(obj2.name); // Sara
```

Explanation:

- In primitive data types, copying creates an independent value.
- In reference data types, copying creates another reference to the same object.
- Changes made through one reference can be visible through the other.

Note: JavaScript technically passes values in both cases. For objects, the copied value is a reference to the same object.

# 2. DYNAMIC TYPING IN JAVASCRIPT

JavaScript is a dynamically typed language.

It means we do not need to specify the data type when declaring a variable. JavaScript automatically determines the type based on the assigned value.

We can also assign a different type of value to the same variable later.

Example:

```javascript
let a = 10;

console.log(typeof a); // number

a = "Hello";

console.log(typeof a); // string

a = true;

console.log(typeof a); // boolean
```

Here, the same variable stores different types of values.

# 3. TYPEOF OPERATOR

The `typeof` operator is used to check the data type of a value.

Example:

```javascript
console.log(typeof "Hello"); // string
console.log(typeof 10);      // number
console.log(typeof true);    // boolean
console.log(typeof undefined); // undefined
console.log(typeof 10n);     // bigint
console.log(typeof Symbol()); // symbol
```

**Important Typeof Quirks:**

```javascript
console.log(typeof null); // object
```

Why?

This is a historical JavaScript bug. `null` is a primitive value, but `typeof null` returns `"object"`.

Other examples:

```javascript
console.log(typeof []);  // object
console.log(typeof {});  // object
console.log(typeof function() {}); // function
```

Remember: Arrays and null are not primitive object values. Arrays are objects, and `null` is a primitive.

# 4. NaN (Not a Number)

NaN stands for Not a Number.

It represents an invalid numerical result.

Example:

```javascript
console.log("hello" - 5); // NaN
console.log(0 / 0);       // NaN
```

**Why is NaN a Number?**

Because NaN represents an invalid numeric result and belongs to the Number data type.

```javascript
console.log(typeof NaN); // number
```

**Important:**

```javascript
console.log(NaN === NaN); // false
```

NaN is not equal to itself.

To check whether a value is NaN, use:

```javascript
Number.isNaN(NaN); // true
```

# 5. TYPE COERCION

Type coercion means JavaScript automatically converts one data type into another data type when required by an operation.

Example:

```javascript
console.log("5" + 1); // "51"
console.log("5" - 1); // 4
```

Explanation:

- `"5" + 1`: JavaScript converts the number into a string and joins both values.
- `"5" - 1`: JavaScript converts the string into a number and performs subtraction.

## == vs ===

**1. Double Equals (==)**

It checks whether two values are equal after performing type coercion when necessary.

```javascript
console.log(5 == "5"); // true
```

Here, JavaScript converts the string `"5"` into a number.

**2. Triple Equals (===)**

It checks both value and data type without performing type coercion.

```javascript
console.log(5 === "5"); // false
```

Here, one value is a number and the other is a string.

**Remember:**

- `==` checks equality with type coercion.
- `===` checks strict equality without type coercion.
- Prefer `===` in modern JavaScript.

# 6. TRUTHY AND FALSY VALUES

In JavaScript, every value can be evaluated as either true or false inside a condition.

**Falsy Values:**

Falsy values are values that become `false` when converted into Boolean.

There are 8 falsy values in JavaScript:

1. `false`
2. `0`
3. `-0`
4. `0n`
5. `""` (empty string)
6. `null`
7. `undefined`
8. `NaN`

`document.all` is also a special legacy exception that behaves as falsy in browsers.

**Truthy Values:**

All values other than falsy values are truthy.

Examples:

```javascript
Boolean("Hello"); // true
Boolean(1);       // true
Boolean([]);      // true
Boolean({});      // true
Boolean("0");     // true
```

Important: Empty arrays and empty objects are also truthy.

**Double NOT (!!) Operator**

We use `!!` to convert any value into its Boolean equivalent.

```javascript
console.log(!!10);        // true
console.log(!!0);         // false
console.log(!!"Hello");   // true
console.log(!!undefined); // false
```

# 7. PREDICT THE OUTPUT

```javascript
console.log(true + false); // 1

console.log(null + 1); // 1

console.log(5 + "5"); // "55"

console.log(!!undefined); // false
```

Explanation:

1. `true + false`: true becomes 1 and false becomes 0. Result = 1.
2. `null + 1`: null becomes 0. Result = 1.
3. `5 + "5"`: number 5 becomes a string and both strings are concatenated.
4. `!!undefined`: undefined is falsy, so the result is false.

# 8. OPERATORS IN JAVASCRIPT

Operators are symbols used to perform operations on values and variables.

There are different types of operators:

1. Arithmetic Operators
2. Comparison Operators
3. Logical Operators
4. Assignment Operators
5. Unary Operators
6. Ternary Operator

## 8.1 Arithmetic Operators

Used to perform mathematical operations.

| Operator | Meaning | Example |
|---|---|---|
| + | Addition | 5 + 2 = 7 |
| - | Subtraction | 5 - 2 = 3 |
| * | Multiplication | 5 * 2 = 10 |
| / | Division | 10 / 2 = 5 |
| % | Modulus (remainder) | 5 % 2 = 1 |
| ** | Exponentiation | 2 ** 3 = 8 |

## 8.2 Comparison Operators

Used to compare two values. They return either `true` or `false`.

| Operator | Meaning |
|---|---|
| == | Equal with type coercion |
| === | Strict equality |
| != | Not equal with type coercion |
| !== | Strict not equal |
| > | Greater than |
| < | Less than |
| >= | Greater than or equal to |
| <= | Less than or equal to |

Example:

```javascript
console.log(10 > 5);    // true
console.log(10 < 5);    // false
console.log(5 == "5");  // true
console.log(5 === "5"); // false
```

## 8.3 Logical Operators

Logical operators are used to combine or reverse conditions.

**1. AND (&&)**

Both conditions must be true to get a true result.

If even one condition is false, the result will be false.

```javascript
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && false); // false
```

**2. OR (||)**

If at least one condition is true, the result will be true.

It returns false only when both conditions are false.

```javascript
console.log(true || false);   // true
console.log(false || true);   // true
console.log(false || false);  // false
```

**3. NOT (!)**

The NOT operator reverses the Boolean value.

```javascript
console.log(!true);  // false
console.log(!false); // true
```

Note: In JavaScript, `&&` and `||` can return the actual operand value, not necessarily a Boolean.

## 8.4 Assignment Operators

Used to assign values to variables.

| Operator | Example | Meaning |
|---|---|---|
| = | a = 10 | Assign |
| += | a += 5 | a = a + 5 |
| -= | a -= 5 | a = a - 5 |
| *= | a *= 2 | a = a * 2 |
| /= | a /= 2 | a = a / 2 |
| %= | a %= 2 | a = a % 2 |

## 8.5 Unary Operators

Unary operators work on a single operand.

Important unary operators:

- `+` : Converts a value into a number.
- `-` : Converts a value into a number and makes it negative.
- `!` : Reverses the Boolean value.
- `typeof` : Checks the data type.
- `++` : Increases the value by 1.
- `--` : Decreases the value by 1.

Example:

```javascript
let a = 10;

console.log(+ "5"); // 5
console.log(-a);    // -10
console.log(!true); // false

a++;
console.log(a); // 11

a--;
console.log(a); // 10
```

## 8.6 Ternary Operator (?:)

The ternary operator is a short way of writing an if-else condition.

Syntax:

```javascript
condition ? code_if_true : code_if_false;
```

Example:

```javascript
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result); // Adult
```

If the condition is true, the first expression executes. Otherwise, the second expression executes.

## 8.7 instanceof Operator

The `instanceof` operator checks whether an object belongs to a particular class or has a constructor's prototype in its prototype chain.

Example:

```javascript
let arr = [10, 20, 30];

console.log(arr instanceof Array);  // true
console.log(arr instanceof Object); // true
```

Here, `arr` is an instance of Array.

# 9. CONTROL FLOW

Control flow determines the order in which JavaScript executes code.

It helps us make decisions based on conditions.

Main types:

1. if
2. if-else
3. else-if
4. switch-case
5. Early Return Pattern

## 9.1 if Statement

The if statement executes code only when the given condition is true.

Syntax:

```javascript
if (condition) {
    // Code executes if condition is true
}
```

Example:

```javascript
let age = 20;

if (age >= 18) {
    console.log("You can vote");
}
```

A condition is evaluated as either truthy or falsy.

## 9.2 if-else Statement

Used when we want to execute one block if the condition is true and another block if it is false.

```javascript
let age = 16;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

## 9.3 else-if Statement

Used when we have multiple conditions to check.

```javascript
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
```

JavaScript checks conditions from top to bottom. Once a condition is true, its block executes and the remaining conditions are skipped.

## 9.4 switch-case

The switch statement is used when we need to compare one expression against multiple possible values.

Example:

```javascript
let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}
```

**Important Terms:**

- `case`: Defines a possible matching value.
- `break`: Stops execution of the switch statement.
- `default`: Executes when no case matches.

**What is Fall Through in Switch?**

Fall through happens when we do not use `break` after a case.

JavaScript continues executing the next cases even if they do not match.

Example:

```javascript
let a = 1;

switch (a) {
    case 1:
        console.log("One");

    case 2:
        console.log("Two");
        break;

    default:
        console.log("Other");
}
```

Output:

```text
One
Two
```

Here, after matching case 1, JavaScript continues to case 2 because there is no break after case 1.

## 9.5 Early Return Pattern

Early return means returning from a function as soon as a condition is met instead of writing multiple nested if-else statements.

It makes code cleaner and easier to understand.

Example:

```javascript
function checkAge(age) {

    if (age < 18) {
        return "Not allowed";
    }

    return "Allowed";
}

console.log(checkAge(20)); // Allowed
```

Here, if age is less than 18, the function immediately returns and stops executing.

# 10. LOOPS IN JAVASCRIPT

Loops are used to execute a block of code repeatedly until a given condition becomes false.

Main loops:

1. for loop
2. while loop

## 10.1 for Loop

A for loop is generally used when we know how many times we want to execute the code.

It has three parts:

1. Initialization: Where to start?
2. Condition: When to stop?
3. Update: How to move forward?

Syntax:

```javascript
for (initialization; condition; update) {
    // Code to execute
}
```

Example:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Output:

```text
1
2
3
4
5
```

Working:

- `let i = 1` : Starting point.
- `i <= 5` : Condition to continue.
- `i++` : Increases the value by 1 after each iteration.

## 10.2 while Loop

A while loop executes code as long as the given condition is true.

It is generally used when we do not know exactly how many times the loop will run.

Syntax:

```javascript
initialization;

while (condition) {
    // Code to execute

    update;
}
```

Example:

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);

    i++;
}
```

Output:

```text
1
2
3
4
5
```

Working:

- Initialization: Where to start?
- Condition: When to stop?
- Update: How to move forward?

**Difference between for and while:**

- In a for loop, initialization, condition and update are written together.
- In a while loop, initialization and update are written separately.
- Both loops can be used to repeat code until a condition becomes false.

## 10.3 break Statement

The break statement immediately terminates the loop.

Example:

```javascript
for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        break;
    }

    console.log(i);
}
```

Output:

```text
1
2
```

When `i` becomes 3, the loop stops completely.

## 10.4 continue Statement

The continue statement skips the current iteration and moves to the next iteration.

Example:

```javascript
for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}
```

Output:

```text
1
2
4
5
```

When `i` becomes 3, that iteration is skipped, but the loop continues.

# QUICK REVISION

1. JavaScript has 7 primitive data types.
2. Primitive values are copied independently.
3. Reference values can share the same underlying object.
4. `typeof null` returns `"object"` because of a historical JavaScript bug.
5. `NaN` means Not a Number, but its type is Number.
6. `NaN === NaN` returns false.
7. `==` allows type coercion, while `===` does not.
8. Truthy values behave like true in conditions.
9. Falsy values behave like false in conditions.
10. `!!value` converts a value into its Boolean equivalent.
11. `&&` means AND, `||` means OR and `!` means NOT.
12. `instanceof` checks an object's prototype chain.
13. Control flow decides which code executes.
14. Fall through happens when a switch case has no break.
15. Early return helps avoid unnecessary nested conditions.
16. `break` stops the loop.
17. `continue` skips the current iteration and moves to the next one.


# JavaScript Functions

## 1. What is a Function?

A function is a reusable block of code designed to perform a particular task.

Instead of writing the same code again and again, we can define a function once and call it whenever required.

**Syntax:**

```javascript
function functionName() {
    // code to execute
}

functionName(); // Function call
```

**Example:**

```javascript
function greet() {
    console.log("Hello Fatima");
}

greet();
greet();
```

**Output:**
```text
Hello Fatima
Hello Fatima
```

A function executes only when it is called, except for immediately invoked functions (IIFE).

---

## 2. Function Declaration

A function declaration is a way of defining a function using the `function` keyword followed by a function name.

**Syntax:**

```javascript
function functionName(parameters) {
    // function body
}
```

**Example:**

```javascript
function greet() {
    console.log("Hello World");
}

greet();
```

**Important Points:**

- Function declarations have a function name.
- They can be called multiple times.
- They are fully hoisted.
- They can be called before their definition in the code.

**Example of Hoisting:**

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

Output:
```text
Hello
```

---

## 3. Function Expression

When we store a function inside a variable, it is called a function expression.

A function expression can be named or anonymous.

**Example:**

```javascript
const greet = function() {
    console.log("Hello World");
};

greet();
```

Here:
- `greet` is a variable.
- The function is stored as a value inside the variable.
- The function does not have its own name, so it is an anonymous function.

**Named Function Expression:**

```javascript
const greet = function sayHello() {
    console.log("Hello");
};

greet();
```

**Important Points:**

- Function expressions are not fully hoisted.
- They cannot be called before the variable is initialized.
- Their hoisting behavior depends on whether `var`, `let`, or `const` is used.

---

## 4. Arrow Functions

Arrow functions provide a shorter syntax for writing functions. They were introduced in ES6 (ECMAScript 2015).

**Normal Function:**

```javascript
function add(a, b) {
    return a + b;
}
```

**Arrow Function:**

```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));
```

Output:
```text
30
```

### Different Ways to Write Arrow Functions

**1. No parameters:**

```javascript
const greet = () => {
    console.log("Hello");
};

greet();
```

**2. Single parameter:**

Parentheses are optional when there is exactly one simple parameter.

```javascript
const square = num => {
    return num * num;
};

console.log(square(5));
```

Output:
```text
25
```

**3. Multiple parameters:**

```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));
```

**4. Implicit Return:**

When an arrow function contains only one expression, we can remove the curly braces and the `return` keyword.

```javascript
const square = num => num * num;

console.log(square(5));
```

Output:
```text
25
```

**5. Returning an Object:**

To implicitly return an object, wrap it inside parentheses.

```javascript
const getUser = () => ({
    name: "Fatima",
    age: 25
});

console.log(getUser());
```

**Important Differences Between Normal and Arrow Functions:**

| Normal Function | Arrow Function |
|---|---|
| Uses `function` keyword | Uses `=>` |
| Has its own `this` | Does not have its own `this` |
| Has its own `arguments` object | Does not have its own `arguments` object |
| Can be used as a constructor with `new` | Cannot be used as a constructor |
| Can be used as a function declaration | Usually written as an expression |

---

## 5. Parameters vs Arguments

These two terms are related but have different meanings.

**Parameters:** Variables written inside the function definition.

**Arguments:** Actual values passed to a function when calling it.

**Example:**

```javascript
function add(a, b) {
    return a + b;
}

add(10, 20);
```

Here:
- `a` and `b` are parameters.
- `10` and `20` are arguments.

Think of parameters as empty boxes and arguments as values placed inside those boxes.

---

## 6. Default Parameters

Default parameters allow us to assign default values to function parameters.

If no argument is passed or the argument is `undefined`, the default value is used.

**Example:**

```javascript
function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet("Fatima");
greet();
```

Output:
```text
Hello Fatima
Hello Guest
```

**Another Example:**

```javascript
function add(a = 10, b = 20) {
    return a + b;
}

console.log(add());
console.log(add(5));
console.log(add(5, 15));
```

Output:
```text
30
25
20
```

**Important:** Passing `null` does not activate the default parameter because `null` is an explicitly supplied value.

---

## 7. Rest Parameters (...)

Rest parameters allow a function to accept any number of arguments and collect them into a single array.

They are represented using three dots (`...`).

**Example:**

```javascript
function add(...numbers) {
    console.log(numbers);
}

add(10, 20, 30, 40);
```

Output:
```javascript
[10, 20, 30, 40]
```

**Practical Example:**

```javascript
function add(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

console.log(add(10, 20, 30));
```

Output:
```text
60
```

**Important Points:**

- Rest parameters collect multiple arguments into an array.
- There can be only one rest parameter.
- The rest parameter must be the last parameter in a function definition.

**Example:**

```javascript
function display(name, ...marks) {
    console.log(name);
    console.log(marks);
}

display("Fatima", 80, 90, 95);
```

Output:
```text
Fatima
[80, 90, 95]
```

---

## 8. Spread Operator (...)

The spread operator expands an iterable, such as an array or string, into individual elements.

It also allows us to expand enumerable properties of objects.

**Example 1: Copying an Array**

```javascript
let arr1 = [10, 20, 30];

let arr2 = [...arr1];

console.log(arr2);
```

Output:
```javascript
[10, 20, 30]
```

**Example 2: Combining Arrays**

```javascript
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let result = [...arr1, ...arr2];

console.log(result);
```

Output:
```javascript
[1, 2, 3, 4, 5, 6]
```

**Example 3: Passing Array Elements to a Function**

```javascript
function add(a, b, c) {
    return a + b + c;
}

let numbers = [10, 20, 30];

console.log(add(...numbers));
```

Output:
```text
60
```

**Example 4: Copying an Object**

```javascript
let user = {
    name: "Fatima",
    age: 25
};

let updatedUser = {
    ...user,
    city: "Pune"
};

console.log(updatedUser);
```

**Important:** Spread creates a shallow copy, not a deep copy.

### Rest vs Spread

| Rest | Spread |
|---|---|
| Collects multiple values | Expands multiple values |
| Creates an array of collected arguments | Expands an iterable into individual elements |
| Used in function parameters | Used in function calls, arrays and objects |
| Example: `function add(...nums)` | Example: `add(...arr)` |

The same `...` syntax has different meanings depending on where it is used.

---

## 9. Return Values

The `return` keyword sends a value from a function back to the place where the function was called.

**Example:**

```javascript
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);
```

Output:
```text
30
```

**Important Points:**

1. Return sends a value back to the caller.
2. Return immediately terminates the function.
3. Code written after a return statement in the same execution path will not execute.
4. If a function does not return anything explicitly, it returns `undefined`.

**Example:**

```javascript
function greet() {
    console.log("Hello");
}

let result = greet();

console.log(result);
```

Output:
```text
Hello
undefined
```

### Difference Between console.log() and return

`console.log()` displays something in the console.

`return` sends a value back from a function so it can be stored, reused or passed to another function.

```javascript
function add(a, b) {
    console.log(a + b);
}

let result = add(10, 20);

console.log(result);
```

Output:
```text
30
undefined
```

---

## 10. Early Returns

Early return means returning from a function as soon as a particular condition is satisfied.

It helps avoid unnecessary execution and deeply nested conditions.

**Example:**

```javascript
function checkAge(age) {

    if (age < 18) {
        return "Not Eligible";
    }

    return "Eligible";
}

console.log(checkAge(15));
console.log(checkAge(25));
```

Output:
```text
Not Eligible
Eligible
```

**Another Example:**

```javascript
function calculateDiscount(price) {

    if (price <= 0) {
        return "Invalid Price";
    }

    if (price > 1000) {
        return price * 0.10;
    }

    return 0;
}
```

Early returns make code easier to read and maintain.

---

## 11. First-Class Functions

In JavaScript, functions are treated as first-class citizens.

This means functions can be treated like normal values.

We can:

1. Store functions inside variables.
2. Pass functions as arguments to other functions.
3. Return functions from other functions.
4. Store functions inside arrays and objects.

**Example 1: Store a Function in a Variable**

```javascript
const greet = function() {
    console.log("Hello");
};

greet();
```

**Example 2: Pass a Function as an Argument**

```javascript
function greet() {
    console.log("Hello Fatima");
}

function execute(fn) {
    fn();
}

execute(greet);
```

Here, the function `greet` is passed as an argument without calling it immediately.

**Example 3: Store Functions in an Array**

```javascript
const functions = [
    function() {
        console.log("Hello");
    },

    function() {
        console.log("Welcome");
    }
];

functions[0]();
functions[1]();
```

**Important:** First-class functions are a JavaScript language feature that allows functions to be treated like values.

---

## 12. Higher-Order Functions (HOF)

A higher-order function is a function that does at least one of the following:

1. Accepts another function as an argument.
2. Returns another function.

**Example 1: Accepting a Function as an Argument**

```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log(calculate(10, 20, add));
console.log(calculate(10, 20, multiply));
```

Output:
```text
30
200
```

Here:
- `calculate()` is a higher-order function.
- `add()` and `multiply()` are callback functions when passed to `calculate()`.
- `operation` receives the function.

**Example 2: Returning a Function**

```javascript
function outer() {

    return function() {
        console.log("Hello from inner function");
    };

}

const result = outer();

result();
```

Output:
```text
Hello from inner function
```

### Real-Life Examples of Higher-Order Functions

JavaScript provides built-in higher-order array methods.

**1. map()**

Creates a new array by applying a function to every element.

```javascript
let numbers = [1, 2, 3, 4];

let result = numbers.map(num => num * 2);

console.log(result);
```

Output:
```javascript
[2, 4, 6, 8]
```

**2. filter()**

Creates a new array containing elements that satisfy a condition.

```javascript
let numbers = [1, 2, 3, 4, 5, 6];

let result = numbers.filter(num => num > 3);

console.log(result);
```

Output:
```javascript
[4, 5, 6]
```

**3. forEach()**

Executes a callback function for every element of an array.

```javascript
let numbers = [1, 2, 3];

numbers.forEach(num => {
    console.log(num);
});
```

Output:
```text
1
2
3
```

**4. reduce()**

Reduces an array to a single accumulated value.

```javascript
let numbers = [10, 20, 30, 40];

let total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);
```

Output:
```text
100
```

**Remember:**

- First-class functions means functions can be treated as values.
- Higher-order functions use this feature by accepting or returning functions.
- A callback is a function passed as an argument to another function.

---

## 13. Pure vs Impure Functions

### Pure Functions

A pure function is a function that follows two main rules:

1. The same input always produces the same output.
2. It does not cause side effects or modify external state.

**Example:**

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
console.log(add(10, 20));
```

Output:
```text
30
30
```

The function always returns the same output for the same input.

### Impure Functions

An impure function is a function that depends on or modifies external state, or causes side effects.

**Example 1: Modifying External Variables**

```javascript
let count = 0;

function increment() {
    count++;
    return count;
}

console.log(increment());
console.log(increment());
```

Output:
```text
1
2
```

Here, the function modifies an external variable.

**Example 2: Using Random Values**

```javascript
function generateNumber() {
    return Math.random();
}

console.log(generateNumber());
```

The output can change even when the function is called without different arguments.

### Pure vs Impure Comparison

| Pure Functions | Impure Functions |
|---|---|
| Same input produces same output | Output may depend on external state |
| No side effects | Can cause side effects |
| Do not modify external state | May modify external state |
| Easier to test | Can be harder to test |

**Why are pure functions useful?**

- Easier debugging.
- Predictable outputs.
- Easier testing.
- Better code reusability.
- Useful in functional programming and React.

---

## 14. Lexical Scoping

Lexical scoping means that the accessibility of variables is determined by where functions and blocks are written in the source code.

A function can access variables from its own scope and its outer scopes.

JavaScript looks for variables in the following order:

1. Local scope.
2. Parent or outer function scope.
3. Global scope.

This process is called the scope chain.

**Example:**

```javascript
let name = "Fatima";

function outer() {

    let age = 25;

    function inner() {
        console.log(name);
        console.log(age);
    }

    inner();
}

outer();
```

Output:
```text
Fatima
25
```

**Explanation:**

- `name` is declared in the global scope.
- `age` is declared inside `outer()`.
- `inner()` is declared inside `outer()`.
- Therefore, `inner()` can access both `age` and `name`.

### Important Rule

Inner functions can access variables from outer functions, but outer functions cannot directly access variables declared inside inner functions.

**Example:**

```javascript
function outer() {

    function inner() {
        let secret = "Private Data";
    }

    inner();

    console.log(secret);
}

outer();
```

Output:
```text
ReferenceError: secret is not defined
```

The variable `secret` belongs to the inner function's local scope.

---

## 15. Closures (Most Important Topic)

A closure is created when an inner function remembers and continues to access variables from its outer lexical scope, even after the outer function has finished executing.

In simple words:

An inner function remembers the variables of its parent function even when the parent function has completed its execution.

### Example:

```javascript
function outer() {

    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

const result = outer();

result();
result();
result();
```

Output:
```text
1
2
3
```

### How Does Closure Work?

Step 1: We call `outer()`.

Step 2: A variable `count` is initialized with 0.

Step 3: The inner function `inner()` is returned.

Step 4: The outer function finishes its execution.

Step 5: Even after the outer function finishes, the returned inner function remembers the variable `count`.

Step 6: Every time we call `result()`, the same `count` variable is updated.

**Important:** JavaScript keeps the outer lexical environment accessible as long as it is needed by the closure. It is not a normal copy of the variable.

### Closure Example 2: Data Privacy

Closures can help create private variables that cannot be directly accessed from outside.

```javascript
function bankAccount() {

    let balance = 1000;

    return {

        deposit(amount) {
            balance += amount;
            return balance;
        },

        checkBalance() {
            return balance;
        }

    };
}

const account = bankAccount();

console.log(account.checkBalance());
console.log(account.deposit(500));
console.log(account.checkBalance());
```

Output:
```text
1000
1500
1500
```

Here:
- `balance` is a private variable.
- We cannot directly access `balance` from outside.
- The returned methods can access and modify it because of closures.

### Closure Example 3: Function Factory

A function factory is a function that returns another function.

```javascript
function multiplier(x) {

    return function(y) {
        return x * y;
    };

}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));
```

Output:
```text
10
15
```

Here, the returned functions remember their respective values of `x`.

### Why Are Closures Important?

Closures are used in:

1. Data privacy.
2. Maintaining state.
3. Function factories.
4. Event handlers.
5. Callbacks.
6. JavaScript modules.
7. React hooks and event handling.

### Closure vs Lexical Scoping

| Lexical Scoping | Closure |
|---|---|
| Determines variable accessibility based on code structure | Allows a function to retain access to its outer lexical environment |
| Defines where variables can be accessed | Uses lexical scope even after the outer function finishes |
| A fundamental JavaScript rule | A behavior based on lexical scoping |

**Remember:** Every closure relies on lexical scoping, but lexical scoping itself does not necessarily mean a closure is being used.

---

## 16. IIFE (Immediately Invoked Function Expression)

IIFE stands for Immediately Invoked Function Expression.

It is a function expression that executes immediately after it is created.

**Example:**

```javascript
(function() {
    console.log("Hello World");
})();
```

Output:
```text
Hello World
```

### Arrow Function IIFE

```javascript
(() => {
    console.log("Hello Fatima");
})();
```

### IIFE with Parameters

```javascript
(function(name) {
    console.log("Hello " + name);
})("Fatima");
```

Output:
```text
Hello Fatima
```

### Why Use IIFE?

1. To execute code immediately.
2. To create a separate function scope.
3. To avoid polluting the global scope.
4. To keep variables private within the function.

**Note:** IIFEs were especially useful before modern JavaScript modules became widely available.

---

## 17. Hoisting

Hoisting is JavaScript's behavior of processing declarations before executing the code.

It is important to understand that hoisting does not mean JavaScript literally moves all code to the top.

### 1. Function Declaration Hoisting

Function declarations are fully hoisted.

This means we can call them before their definition.

```javascript
greet();

function greet() {
    console.log("Hello World");
}
```

Output:
```text
Hello World
```

### 2. Function Expression with var

```javascript
greet();

var greet = function() {
    console.log("Hello World");
};
```

Output:
```text
TypeError: greet is not a function
```

**Why?**

- The variable declaration `var greet` is hoisted.
- It is initialized with `undefined`.
- The function assignment happens only when execution reaches that line.
- Therefore, calling `greet()` before assignment produces a TypeError.

### 3. Function Expression with let

```javascript
greet();

let greet = function() {
    console.log("Hello World");
};
```

Output:
```text
ReferenceError
```

### 4. Function Expression with const

```javascript
greet();

const greet = function() {
    console.log("Hello World");
};
```

Output:
```text
ReferenceError
```

**Why?**

Variables declared with `let` and `const` are hoisted but remain in the Temporal Dead Zone (TDZ) until their initialization is executed.

### Hoisting Comparison

| Feature | Function Declaration | Function Expression |
|---|---|---|
| Syntax | `function greet() {}` | `const greet = function() {}` |
| Function hoisting | Fully hoisted | Not fully hoisted |
| Can call before definition | Yes | No |
| With var | Not applicable | Variable initialized as undefined |
| With let/const | Not applicable | Cannot access before initialization |

---

# 18. Important JavaScript Function Interview Questions

**Q1. What is the difference between function declaration and function expression?**

A function declaration defines a function directly using the function keyword. A function expression stores a function inside a variable. Function declarations are fully hoisted, while function expressions follow the hoisting behavior of their variables.

**Q2. What is an arrow function?**

An arrow function is a shorter way of writing a function using the `=>` syntax. It does not have its own `this` or `arguments` object.

**Q3. What is the difference between parameters and arguments?**

Parameters are variables defined in a function declaration, whereas arguments are actual values passed when calling the function.

**Q4. What is a callback function?**

A callback is a function passed as an argument to another function and invoked by that function.

**Q5. What is a higher-order function?**

A higher-order function is a function that accepts another function as an argument or returns another function.

**Q6. What is a closure?**

A closure is created when an inner function remembers and continues to access variables from its outer lexical scope, even after the outer function has completed execution.

**Q7. What is lexical scoping?**

Lexical scoping means variable accessibility is determined by where functions and blocks are defined in the source code.

**Q8. What is an IIFE?**

An IIFE is an immediately invoked function expression that executes as soon as it is created.

**Q9. What is the difference between rest and spread operators?**

Rest collects multiple arguments into an array, whereas spread expands an iterable into individual elements.

**Q10. What happens if a function does not return anything?**

It returns `undefined` by default.

**Q11. What is the difference between return and console.log?**

`return` sends a value back from a function, while `console.log()` displays information in the console.

**Q12. Can an arrow function be used as a constructor?**

No. Arrow functions cannot be used with the `new` keyword because they do not have their own constructor behavior.

**Q13. What is a pure function?**

A pure function always produces the same output for the same input and does not cause side effects.

**Q14. What is early return?**

Early return means exiting a function as soon as a particular condition is satisfied, avoiding unnecessary execution.

---

# 19. Quick Revision

| Concept | Meaning |
|---|---|
| Function Declaration | Defines a function using the function keyword |
| Function Expression | Stores a function in a variable |
| Arrow Function | Shorter function syntax using `=>` |
| Parameters | Variables in a function definition |
| Arguments | Actual values passed to a function |
| Default Parameters | Provide default values |
| Rest Parameters | Collect multiple arguments into an array |
| Spread Operator | Expands iterable values |
| Return | Sends a value back from a function |
| Early Return | Exits a function early |
| First-Class Functions | Functions can be treated as values |
| Higher-Order Functions | Accept or return other functions |
| Callback | A function passed to another function |
| Pure Function | Same input produces same output without side effects |
| Impure Function | Depends on or causes external side effects |
| Lexical Scoping | Scope is determined by code structure |
| Closure | Inner function remembers its outer variables |
| IIFE | Function expression that executes immediately |
| Hoisting | Declarations are processed before execution |

---

# 20. Practice Tasks

Try implementing these programs yourself without looking at the solutions.

1. Write a function to find the square of a number.
2. Write a function to check whether a number is even or odd.
3. Write an arrow function to calculate the sum of two numbers.
4. Write a function using default parameters to greet a user.
5. Write a function using rest parameters to calculate the sum of any number of values.
6. Use the spread operator to combine two arrays.
7. Write a function that returns the largest of three numbers.
8. Use `map()` to multiply every element of an array by 2.
9. Use `filter()` to get all even numbers from an array.
10. Use `reduce()` to calculate the sum of an array.
11. Create a higher-order function that accepts an operation as an argument.
12. Create a function that returns another function.
13. Create a counter using closures.
14. Create a bank account example using closures and private variables.
15. Write an IIFE that prints your name.
16. Demonstrate the difference between function declaration and function expression hoisting.
17. Write a pure function and an impure function.
18. Create a function factory that generates multiplication functions.

**Learning Priority:**

- Must understand deeply: Closures, lexical scoping, higher-order functions, callbacks and hoisting.
- Must practice: Rest, spread, return, map, filter and reduce.
- Must remember: IIFE, function declarations, expressions and arrow function syntax.

**End of JavaScript Functions Notes.**
