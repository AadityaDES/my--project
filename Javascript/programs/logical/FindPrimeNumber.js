//The No. which is divide by 1 or its own number is called Prime No.

let num = 1;
let count = 0;

for (let i = 2; i < num; i++) {
    if (num % i === 0) {
        count++;
        break;
    }
}

if (count === 0 && num > 1) {
    console.log("Number is prime number");
} else {
    console.log("Number is not prime number");
}