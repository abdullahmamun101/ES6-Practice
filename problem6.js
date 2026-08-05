function recieptGenrator(pen, price, qty) {
    const total = price * qty;
    return `${pen} x${qty} = ${total} Taka`
}

console.log(recieptGenrator("Pen", 10, 5));
console.log(recieptGenrator("NoteBook", 40, 2));
console.log(recieptGenrator("Scale", 55, 1));
console.log(recieptGenrator("chocolet", 15, 6));
console.log(recieptGenrator("chips", 20, 3));