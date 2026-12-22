//       *		
//		***
//	   *****
//    *******		
//	   *****
//		***
//		 *


let row = 7;
let star = 1;
let space = 3;

for (let i = 1; i <= row; i++) {
    let str = "";
    for (let j = 1; j <= space; j++) {
        str = str + " ";
    }
    for (let k = 1; k <= star; k++) {
        str = str + "*";
    }
    console.log(str);
    if (i < 4) {
        star = star + 2;
        space--;
    } else {
        star = star - 2;
        space++;
    }
}











// // Upper half
// for (let i = 1; i <= 4; i++) {
//     let str = "";

//     // Spaces
//     for (let j = 1; j <= 4 - i; j++) {
//         str = str + " ";
//     }

//     // Stars
//     for (let k = 1; k <= (2 * i - 1); k++) {
//         str = str + "*";
//     }

//     console.log(str);
// }

// // Lower half
// for (let i = 3; i >= 1; i--) {
//     let str = "";

//     // Spaces
//     for (let j = 1; j <= 4 - i; j++) {
//         str = str + " ";
//     }

//     // Stars
//     for (let k = 1; k <= (2 * i - 1); k++) {
//         str = str + "*";
//     }

//     console.log(str);
// }