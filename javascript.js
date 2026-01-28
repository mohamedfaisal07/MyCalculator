const display = document.getElementById("display");

function appendTodisplay(input){
    display.value += input;

}

function clearDisplay(){
    display.value = '';


}

function calculate(){
    try{
        display.value = safeCalculate(display.value);
    
    } catch(error){
        display.value = 'Error';
    }
    
}
function safeCalculate(expression) {
    return Function('"use strict"; return (' + expression + ')')();
}
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^[0-9]$/.test(key) || "+-*/.".includes(key)) {
        appendTodisplay(key);
    }
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});