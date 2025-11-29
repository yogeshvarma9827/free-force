const words = [
    { word: "apple", hint: "A common fruit" },
    { word: "computer", hint: "An electronic device" },
    { word: "javascript", hint: "Programming language of the web" },
    { word: "pizza", hint: "Popular Italian food" },
    { word: "elephant", hint: "The largest land animal" }
];

let chosenWord = "";
let guessedLetters = [];
let wrongLetters = [];

function startGame() {
    const random = words[Math.floor(Math.random() * words.length)];
    chosenWord = random.word;
    document.getElementById("hint").textContent = random.hint;

    guessedLetters = Array(chosenWord.length).fill("_");
    wrongLetters = [];

    updateDisplay();
    document.getElementById("letterInput").value = "";
}

function updateDisplay() {
    document.getElementById("wordDisplay").textContent = guessedLetters.join(" ");
    document.getElementById("wrongLetters").textContent = wrongLetters.join(", ");
}

function guessLetter() {
    const input = document.getElementById("letterInput");
    const letter = input.value.toLowerCase();

    if (!letter.match(/[a-z]/) || letter.length !== 1) {
        alert("Please enter a valid letter!");
        input.value = "";
        return;
    }

    if (guessedLetters.includes(letter) || wrongLetters.includes(letter)) {
        alert("You already guessed that letter!");
        input.value = "";
        return;
    }

    if (chosenWord.includes(letter)) {
        // Fill correct positions
        for (let i = 0; i < chosenWord.length; i++) {
            if (chosenWord[i] === letter) {
                guessedLetters[i] = letter;
            }
        }
    } else {
        wrongLetters.push(letter);
    }

    input.value = "";
    updateDisplay();
    checkWin();
}

function checkWin() {
    if (!guessedLetters.includes("_")) {
        setTimeout(() => alert("🎉 Congratulations! You guessed the word!"), 100);
    }
}

window.onload = startGame;
