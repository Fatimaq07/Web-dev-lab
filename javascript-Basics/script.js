/* 1 .Print numbers from 1 to 10 using a for loop

for(let i = 1; i<11 ; i++){
   console.log(i)
 } */

/* 2.Print numbers from 10 to 1 using a while loop

 let i = 10;
 while(i>=1){
     console.log(i);
     i--;
 } */

/* 3.Print even numbers from 1 to 20 using a for loop 
 for(let i = 1; i<21;i++){
    if (i%2=== 0){
        console.log(i)
    }
    
}
 */


/* 4.Print odd numbers from 1 to 15 using a while loop

let i = 1;
while(i<16){
    if (i%2 === 1){
        console.log(i)
    }
        i++;
} */

/* 5.Print the multiplication table of 5(i.e.5x1 = 5)

for(let i  = 1 ; i<11;i++){
    console.log(`5 * ${i}= ${5*i}`)
} */

/* 6. Find the sum of numbers from 1 to 100 using a loop
let sum = 1;
for(let i = 1;i<101;i++){
    sum = sum + i;
    
}
console.log(sum); */

/* 7.Print all numbers between 1 to 50 that are divisible by 3.
for(let i = 1; i<51; i++){
    if (i%3 === 0){
        console.log(i)
    }
} */


/* 8. Ask the user for a number and print whether each number from 1 to that number is even or odd


let val = prmpt("tell me your number :- ");
for(let i =1; i<=val; i++){
    if(i%2===0){
        console.log(`${i} is even`);

    }else{
        console.log(`${i} is odd`);
    }
}
 */

/* 9.Count how many numbers between 1 to 100 are divisible by both 3 and 5 

for (let i =1;i<101; i++){
    if(i%3===0 && i%5===0){
        console.log(i);
    }
} */


/* 10. Stop at First multiple of 7- Write a loop from 1 to 100 that - prints each number, stops completely when it finds the first number divisible by 7

for(let i  = 1; i<101; i++){
    if(i%7 === 0){
        break;
    }
    console.log(i);
}
 */

/* function getScore(...scores){
    scores.forEach(function(val){
        total  = totall + val;

    });
    return total;
}
getScore(10,12,14,18); */

