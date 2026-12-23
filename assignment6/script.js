
let count = 0;

let display = document.getElementById("count");

document.getElementById("increment").onclick = function() {
    count++;
    updateCounter();
};

document.getElementById("decrement").onclick = function() {
    count--;
    updateCounter();
};

document.getElementById("reset").onclick = function() {
    count = 0;
    updateCounter();
};

function updateCounter() {
    display.innerText = count;

    if (count > 0) {
        display.style.color = "green";
    }
    else if (count < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }
}
