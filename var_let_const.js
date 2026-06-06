// Đoạn 1
console.log("Đoạn 1:", x);
var x = 5;

// Đoạn 2
try { console.log(y); } catch(e) { console.log("Đoạn 2: Error"); }
let y = 10;

// Đoạn 3
try {
    const z = 15;
    z = 20; 
} catch(e) { console.log("Đoạn 3: Error"); }

// Đoạn 4
const arr = [1, 2, 3];
arr.push(4);
console.log("Đoạn 4:", arr);

// Đoạn 5
let a = 1;
{
    let a = 2;
    console.log("Đoạn 5 - Trong block:", a);
}
console.log("Đoạn 5 - Ngoài block:", a);