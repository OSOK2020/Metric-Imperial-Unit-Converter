/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
let number = ""
const inputEl = document.getElementById('input-el')
const inputBtn = document.getElementById('input-btn')
const lengthEl = document.getElementById('length-el')
const volumeEl = document.getElementById('volume-el')
const massEl = document.getElementById('mass-el')

inputBtn.addEventListener("click", function() {
    number = inputEl.value
    lengthEl.textContent = 
        `
        ${number} meters = ${(number*3.281).toFixed(3)} feet | 
        ${number} feet = ${(number/3.281).toFixed(3)} meters
        `
    volumeEl.textContent = 
        `
        ${number} liters = ${(number*0.264).toFixed(3)} gallons | 
        ${number} gallons = ${(number/0.264).toFixed(3)} liters
        `
    massEl.textContent = 
        `
        ${number} kilograms = ${(number*2.204).toFixed(3)} pounds | 
        ${number} pounds = ${(number/2.204).toFixed(3)} kilograms
        `   
})