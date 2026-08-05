const total = (...numbers) => {
    let sum = 0;

    for (const n of numbers) {
        sum += n;
    }

    return sum;
}

console.log(total(1, 2,8, 5, 154));