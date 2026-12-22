        //*****
		// ****
		//  ***
		//   **
		//    *

let row = 5;
let star = 5;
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
    star--;
    space++;
}
