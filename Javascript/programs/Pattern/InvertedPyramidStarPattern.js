        //*******
        // *****  
		//  ***  
		//   *

 let row = 4;
let star = 7;
let space = 0;

for (let i = 1; i <= row; i++) {
    let str = "";
    for (let j = 1; j <= space; j++) {
        str = str + " ";
    }
    for (let k = 1; k <= star; k++) {
        str = str + "*";
    }
    console.log(str);
    star = star - 2;
    space++;
}

//         for (let i = 4; i >= 1; i--) {
//     let str = "";

//     for (let j = 4; j >= i; j--) {
//         str = str + " ";
//     }

//     for (let k = 1; k <= (2 * i - 1); k++) {
//         str = str + "*";
//     }

//     console.log(str);
// }