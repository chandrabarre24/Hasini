let numbers = [10, 15, 22, 7, 18, 25];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i] + " is Even");
    } else {
        console.log(numbers[i] + " is Odd");
    }
}