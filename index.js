console.log("Hello from Node.js");

//example 2
const studentName = "EDU"
const Course = "MERN stack";
console.log(`${studentName} is learning ${Course}`); 
//(this is called template literals)

//example 3
const price = 50000
const quantity = 3
const total = price * quantity
console.log(`Total Price: ${total}`);

// example 4
function calculateTotal(price, quantity) {
    return price * quantity
}
const result = calculateTotal(2000, 4)
console.log(result);
