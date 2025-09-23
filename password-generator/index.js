const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let pwLength = 16;
const password1El = document.getElementById("pw1");
const password2El = document.getElementById("pw2");
const genBtn = document.getElementById("gen-btn")


genBtn.addEventListener("click", function() {
    password1El.textContent = genPassword();
    password2El.textContent = genPassword();
})


function genPassword() {
    let pwRes = "";
    for (let i = 0; i < pwLength; i++){
        pwRes += selectChar();
    }
    return pwRes;
}

function selectChar() {
    let index = Math.floor(Math.random() * characters.length);
    return characters[index];
}