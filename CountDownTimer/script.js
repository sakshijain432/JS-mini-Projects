let btn = document.getElementById("startBtn");
let timer = document.getElementById("timer");
let message = document.getElementById("message");
let intervalId;

btn.addEventListener("click" , () => {
  let time = parseInt(document.getElementById("timeInput").value);

  if(time <= 0 || isNaN(time) ){
    message.innerText = "Enter a valid number";
    return;
  }
  timer.innerText = time;
  message.innerText = "";

  intervalId =  setInterval(() => {
    time--;
    timer.innerText = time;

    if(time <=0){
      clearInterval(intervalId);
      message.innerText = "Time's Up !";
    }
  } , 1000);
});