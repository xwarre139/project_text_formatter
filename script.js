//textbox.value

let textbox = document.getElementById('wordFormatter');
let output = document.getElementById('outputText');

function Upper(){
    let string = textbox.value;
    string = string.toUpperCase();
    console.log(string);
    outputText.innerText = string
}

function Lower(){
    let string = textbox.value;
    string = string.toLowerCase();
    console.log(string);
    outputText.innerText = string
}

function Cap(){
    let string = textbox.value.split(" ");
    string = string.map((word) => word.charAt(0).toUpperCase() + word.slice(1),).join(" ");
    console.log(string);
    outputText.innerText = string;
}

function Extra(){
    let string = textbox.value;
    string = string.trim();
    console.log(string);
    outputText.innerText = string
}

function Replace(){
    let string = textbox.value;
    string = string.replace(prompt("what do you want to replace:"), prompt("what do you want to replace it with:"));
    console.log(string);
    outputText.innerText = string
}

function Count(){
    let string = textbox.value.length;
    console.log(string);
    outputText.innerText = string
}