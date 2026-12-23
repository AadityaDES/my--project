//    * * * *
//     * * *
//      * * 
//       *	

let row = 4;
let space = 0;
let star = 4;

for (let i = 1; i <= row; i++) {
    let str = "";
    for (let j = 1; j <= space; j++) {
        str = str + " ";
    }
    for (let k = 1; k <= star; k++) {
        str = str + "* ";
    }
    console.log(str);
    star--;
    space++;
}
















// for (let i = 4; i >= 1; i--) {
//     let str = "";

//     for (let j = 4; j > i; j--) {
//         str = str + " ";
//     }

//     for (let k = 1; k <= i; k++) {
//         str = str + "* ";
//     }

//     console.log(str);
// }