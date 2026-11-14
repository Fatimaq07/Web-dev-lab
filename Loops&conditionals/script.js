for(let i = 1; i<11; i++){
    console.log(i)
}

for(let i = 1; i<21; i++){
if (i%2===0){
    console.log(i)

}
}

for(let i = 10; i>0; i--){
    console.log(i)
}

for(let i = 1; i<6; i++){
    console.log("yes")
}


for(let i = 1; i<11; i++){
    if(i%2===0){
        console.log(`${i}-even`)
    }
    else{
        console.log(`${i}-odd`)
    }
}

/* let age = +prompt("enter users age :- ");
if (age>=18){
    console.log("user is eligible to vote");
}else{
    console.log("user is not eligible to vote")
}
    */


for(let i  = 1; i<11; i++){
    console.log(`5 * ${i} = ${5*i}`)
}

let count = 0;
for(let i = 1; i<16; i++){
if(i>8){
    count++;
}
}
console.log(`total count is ${count}`);


let password = "fatima";
let pass = prompt("password btao")

if(pass === null){
    console.error("You cancelled ");

}else{
if(pass === password){
    console.log("matched");

}else{
    console.log("not matched")
}
}


// start
// while(end){
// ....code
// change
// }
let attempts = 0;
let flag = opened;
let passw = "Fatima";
let passwordd = prompt("tell me your password");
attempts++;

if(passwordd === passw) flag = true;

while(passwordd !== pass){
    if(attempts === 3) {
        console.error("Account Locked");
        break;

    }
    passwordd = prompt("tell me your password");
    if(passwordd === passw) flag = true;
    attempts++;


}

if(flag === true) console.log("account opened");