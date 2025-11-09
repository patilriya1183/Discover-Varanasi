let paraDivEl = document.getElementById("paraDiv");

let aboutEl = document.getElementById("about");
let visitTimeEl = document.getElementById("visitTime");
let attractionEl = document.getElementById("attraction");

let aboutBtnEl = document.getElementById("aboutBtn");
let timeBtnEl = document.getElementById("timeBtn");
let attraBtnEl = document.getElementById("attraBtn");

function onAbout(){

    aboutBtnEl.style.backgroundColor ="#E8CED9 ";
    aboutBtnEl.style.color = "black";

    timeBtnEl.style.backgroundColor = "#AD5276";
    timeBtnEl.style.color = "white";

    attraBtnEl.style.backgroundColor ="#AD5276 ";
    attraBtnEl.style.color = "white";

    aboutEl.style.display = "block";
    visitTimeEl.style.display = "none";
    attractionEl.style.display = "none";

}

function onTimeVisit(){

    timeBtnEl.style.backgroundColor = "#E8CED9";
    timeBtnEl.style.color = "black";

    aboutBtnEl.style.backgroundColor ="#AD5276 ";
    aboutBtnEl.style.color = "white";

    attraBtnEl.style.backgroundColor ="#AD5276 ";
    attraBtnEl.style.color = "white";

    aboutEl.style.display = "none";
    visitTimeEl.style.display = "block";
    attractionEl.style.display = "none";
}


function onAttraction(){

    attraBtnEl.style.backgroundColor ="#E8CED9 ";
    attraBtnEl.style.color = "black";

    aboutBtnEl.style.backgroundColor ="#AD5276 ";
    aboutBtnEl.style.color = "white";

    timeBtnEl.style.backgroundColor = "#AD5276";
    timeBtnEl.style.color = "white";

    aboutEl.style.display = "none";
    visitTimeEl.style.display = "none";
    attractionEl.style.display = "block";
}