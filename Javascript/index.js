// grabbing the element
let countEL = document.getElementById("count-el");
let saveEL = document.getElementById("save-el");

// variable 
let count = 0;

// logic
function increment() {
    count +=   1;
    countEL.innerText = count;
}

function decrement() {
    count -= 1;
    countEL.innerText = count;
}

function save(){
    let countStr =count + '-';
    saveEL.textContent += countStr;
    count=0;
    countEL.innerText = count;
}