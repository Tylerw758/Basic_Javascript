// ---------- Counter Functions ----------
let counter = 0;

function updateCounterDisplay() {
    document.getElementById("counter").textContent = counter;
}

function tickUp() {
    counter++;
    updateCounterDisplay();
}

function tickDown() {
    counter--;
    updateCounterDisplay();
}

// ---------- Simple For Loop ----------
function runForLoop() {
    let result = "";

    for (let i = 0; i <= counter; i++) {
        result += i + " ";
    }

    document.getElementById("forLoopResult").textContent = result.trim();
}

// ---------- Repetition with Condition ----------
function showOddNumbers() {
    let result = "";

    for (let i = 1; i <= counter; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }

    document.getElementById("oddNumberResult").textContent = result.trim();
}

// ---------- Arrays ----------
function addMultiplesToArray() {
    let multiples = [];

    for (let i = counter; i >= 5; i--) {
        if (i % 5 === 0) {
            multiples.push(i);
        }
    }

    console.log(multiples);
}

// ---------- Objects and Form Fields ----------
function printCarObject() {
    let type = document.getElementById("carType").value;
    let mpg = document.getElementById("carMPG").value;
    let color = document.getElementById("carColor").value;

    let car = {
        cType: type,
        cMPG: mpg,
        cColor: color
    };

    console.log(car);
}

// ---------- Load Car Data ----------
function loadCar(carNumber) {
    let car;

    if (carNumber === 1) {
        car = carObject1;
    } else if (carNumber === 2) {
        car = carObject2;
    } else if (carNumber === 3) {
        car = carObject3;
    }

    document.getElementById("carType").value = car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;
}

// ---------- Changing Styles ----------
function changeColor(colorChoice) {
    let paragraph = document.getElementById("styleParagraph");

    if (colorChoice === 1) {
        paragraph.style.color = "red";
    } else if (colorChoice === 2) {
        paragraph.style.color = "green";
    } else if (colorChoice === 3) {
        paragraph.style.color = "blue";
    }
}
