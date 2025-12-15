// HTML elements 
const clear = document.querySelector(".clear")
let inputs = document.querySelectorAll("input")
const submit = document.querySelector("button")
// functions 
const clearForm = () => {
    inputs.forEach(input => input.value = '')
    console.log('Hi, Ice!');
}

const validate = (event) => {
    event.preventDefault()
    inputs.forEach(input => {
        if (input.value == ''){
            input.style.border = "2px solid red"
            console.log('Something went wrong');
        } 
        else{
            input.style.border = "2px solid red"
        }
    })
}


// Evene listeners 
clear.addEventListener("click", clearForm)
submit.addEventListener("click", validate)
