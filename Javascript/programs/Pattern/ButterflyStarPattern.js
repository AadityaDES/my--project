//*         *
//**       **
//***     ***
//****   ****
//***** *****
//****   ****
//***     ***
//**       **
//*         *

let row = 9;
let star1 = 1;
let space1 = 4;
let star2 = 1;
let space2 = 5;

for (let i = 1; i <= row; i++) {
    let str = "";
    for (let j = 1; j <= star1; j++) {
        str = str + "*";
    }
    for (let k = 1; k <= space1; k++) {
        str = str + " ";
    }
    for (let l = 1; l <= space2; l++) {
        str = str + " ";
    }
    for (let m = 1; m <= star2; m++) {
        str = str + "*";
    }
    console.log(str);
    if (i < 5) {
        star1++;
        star2++;
        space1--;
        space2--;
    } else {
        star1--;
        star2--;
        space1++;
        space2++;
    }
}

// // Upper half
// for (let i = 1; i <= 5; i++) {
//     let str = "";

//     // Left stars
//     for (let j = 1; j <= i; j++) {
//         str = str + "*";
//     }

//     // Spaces
//     for (let j = 1; j <= 2 * (5 - i) + 1; j++) {
//         str = str + " ";
//     }

//     // Right stars
//     for (let j = 1; j <= i; j++) {
//         str = str + "*";
//     }

//     console.log(str);
// }

// // Lower half
// for (let i = 4; i >= 1; i--) {
//     let str = "";

//     // Left stars
//     for (let j = 1; j <= i; j++) {
//         str = str + "*";
//     }

//     // Spaces
//     for (let j = 1; j <= 2 * (5 - i) + 1; j++) {
//         str = str + " ";
//     }

//     // Right stars
//     for (let j = 1; j <= i; j++) {
//         str = str + "*";
//     }

//     console.log(str);
// }