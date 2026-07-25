const timeDisplay=document.getElementById("time");
const addTenbutton=document.getElementById("add-ten");
const startButton=document.getElementById("start");
const resetButton=document.getElementById("reset");
const stopButton=document.getElementById("stop");
const addoneButton=document.getElementById("add-one");
const addsoButton=document.getElementById("add-so");


let remainingSeconds=0;
let timerId=null;
addoneButton.addEventListener("click",function(){
    remainingSeconds=remainingSeconds+1*60
    updateDisplay();
});
addsoButton.addEventListener("click",function(){
    remainingSeconds=remainingSeconds+1/2*60;
    updateDisplay();
})
addTenbutton.addEventListener("click",function(){
    remainingSeconds=remainingSeconds+10*60;
    updateDisplay();
});

function updateDisplay(){
    const minutes=Math.floor(remainingSeconds/60);
    const seconds=remainingSeconds%60;

    timeDisplay.textContent=
    String(minutes).padStart(2,"0")+
    ":"+
    String(seconds).padStart(2,"0");
};

startButton.addEventListener("click",function(){
   if(timerId !=null || remainingSeconds<=0){
    return;
   }
    timerId=setInterval(function(){
            remainingSeconds=remainingSeconds-1;
            updateDisplay();
            if(remainingSeconds<=0){
                clearInterval(timerId);
                timerId=null;
            }
    },1000)
});

resetButton.addEventListener("click",function(){
clearInterval(timerId);
timerId=null;
remainingSeconds=0;
updateDisplay();
});

stopButton.addEventListener("click",function(){
    clearInterval(timerId);
    timerId=null;

});
