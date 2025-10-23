let storedOrder = [];
let givenOrder = [];
let start = 0;
let level = 0;
let boxes = document.querySelectorAll(".box");


function returnBlink(randomNumber) {
    if (randomNumber == 1) {
        return "one";
    } else if (randomNumber == 2) {
        return "two";
    } else if (randomNumber == 3) {
        return "three";
    } else {
        return "four";
    }
}


function nextLevel() {
    givenOrder = [];
    level++;
    let h2 = document.querySelector("h2");
    h2.innerHTML = `Level ${level}`;
    let randomNumber = Math.floor((Math.random() * 4)) + 1;
    let blinkColorId = returnBlink(randomNumber);
    let blinkColor = document.querySelector(`#${blinkColorId}`);
    blinkColor.classList.add("blink");

    window.setTimeout(function () {
        blinkColor.classList.remove("blink");
    }, 200);

    storedOrder.push(`#${blinkColorId}`);

    console.log(storedOrder);
}

function validate() {

    let order = true;

    for (let i = 0; i < storedOrder.length; i++) {
        if (storedOrder[i] != givenOrder[i]) {
            console.log("Wrong Order!");
            order = false;
            let h2 = document.querySelector("h2");
            h2.innerHTML = 'Game Over! Press <span style="color: red; text-decoration:underline">Enter</span> to restart...😭';
            start = 0;
            level = 0;
            storedOrder = [];
            givenOrder = [];
            break;
        }
    }


    if (order) {
        console.log("Crct Order...nxt level!")
        let h2 = document.querySelector("h2");
        nextLevel();
    }

}

for (let box of boxes) {
    box.addEventListener("click", function () {
        if (start == 0) return; 
        console.log(`Button with id "#${box.id}" is clicked!`);
        givenOrder.push(`#${box.id}`);
        console.log(givenOrder);
        if (givenOrder.length === storedOrder.length) validate();
    });
}

window.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        if (start == 0) {
            start = 1;
            nextLevel();
        }
    }
});