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