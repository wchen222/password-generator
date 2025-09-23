/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-Btn");
const inputVal = document.getElementById("num-box");
const lengthBox = document.getElementById("length-box");
const volumeBox = document.getElementById("volume-box");
const massBox = document.getElementById("mass-box");

convertBtn.addEventListener("click", function() {
    let num = Number(inputVal.value);
    
    let feet = (num * 3.281).toFixed(3);
    let gallon = (num * 0.264).toFixed(3);
    let pounds = (num * 2.204).toFixed(3);
    
    let meter = (num / 3.281).toFixed(3);
    let liter = (num / 0.264).toFixed(3);
    let kilo = (num / 2.204).toFixed(3);
    
    lengthBox.textContent = `${num} meters = ${feet} feet | ${num} feet = ${meter} meters`;
    volumeBox.textContent = `${num} liters = ${gallon} gallons | ${num} gallons = ${liter} liters`;
    massBox.textContent = `${num} kilos = ${pounds} pounds | ${num} pounds = ${kilo} kilos`;

})


