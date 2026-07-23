let minutes=0;

const timeText=document.getElementById("time");
const addButton=document.getElementById("add");

addButton.addEventListener("click",function(){
    minutes=minutes+10;
    timeText.innerText="現在"+minutes+"分";
});

const reset=document.getElementById("reset");
reset.addEventListener("click",function(){
    minutes=0;
    timeText.innerText="現在"+minutes+"分";
});