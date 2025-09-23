let homeScore = 0;
let guestScore = 0;
const homeScreen = document.getElementById("homeScreen");
const guestScreen = document.getElementById("guestScreen");

function addScore(isHome, num){
    if (isHome)
    {
        homeScore += num;
        homeScreen.textContent = homeScore;
    }
    else {
        guestScore += num;
        guestScreen.textContent = guestScore;
    }
}

function resetAll(){
    homeScore = 0;
    guestScore = 0;
    homeScreen.textContent = homeScore;
    guestScreen.textContent = guestScore;
}

document.getElementById("xBtn1").addEventListener("click", () => addScore(true, 1));
document.getElementById("xBtn2").addEventListener("click", () => addScore(true, 2));
document.getElementById("xBtn3").addEventListener("click", () => addScore(true, 3));
document.getElementById("yBtn1").addEventListener("click", () => addScore(false, 1));
document.getElementById("yBtn2").addEventListener("click", () => addScore(false, 2));
document.getElementById("yBtn3").addEventListener("click", () => addScore(false, 3));
document.getElementById("resetBtn").addEventListener("click", () => resetAll());