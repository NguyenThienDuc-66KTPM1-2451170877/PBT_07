const targetNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 7;
const guessedNumbers = []; 

alert("Chào mừng bạn đến với game Đoán số! Hãy đoán một số từ 1 đến 100. Bạn có 7 lượt đoán.");

while (attempts < maxAttempts) {
    let input = prompt(`Lượt đoán thứ ${attempts + 1}/${maxAttempts}\nNhập số bạn đoán:`);

    if (input === null) {
        alert("Bạn đã thoát game.");
        break;
    }

    let guess = parseInt(input);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        alert("Vui lòng nhập một số hợp lệ từ 1 đến 100!");
        continue;
    }

    if (guessedNumbers.includes(guess)) {
        alert("Bạn đã đoán số này rồi! Hãy thử số khác.");
        continue;
    }

    guessedNumbers.push(guess);
    attempts++;

    if (guess === targetNumber) {
        alert(`Chúc mừng! Bạn đoán đúng sau ${attempts} lần!`);
        break;
    } else if (guess < targetNumber) {
        alert("Cao hơn!");
    } else {
        alert("Thấp hơn!");
    }

    if (attempts === maxAttempts) {
        alert(`Bạn đã hết lượt đoán! Số cần tìm là: ${targetNumber}.`);
    }
}