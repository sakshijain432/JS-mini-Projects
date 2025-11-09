let images = [
  "https://picsum.photos/id/1015/500/300",
  "https://picsum.photos/id/1016/500/300",
  "https://picsum.photos/id/1018/500/300",
  "https://picsum.photos/id/1020/500/300"
];
let slideshow = document.getElementById("slideshow");
let slideImg = document.getElementById("slideImg");
let prev= document.getElementById("prev");
let next = document.getElementById("next");
let index = 0;
let intervalId;

function showImg(i) {
    slideImg.src = images[i];
}
function startSlide () {
    intervalId = setInterval(() => {
    index = (index+1)% images.length;
    showImg(index);
  }, 2000); 
} 

function stopSlide(){
     clearInterval(intervalId);
}
startSlide();

next.addEventListener("click" , () => {
    index = (index+1)%images.length;
    showImg(index);
});

prev.addEventListener("click" , () => {
    index = (index-1 +images.length )%images.length;
    showImg(index);
});

slideshow.addEventListener("mouseover", stopSlide);
slideshow.addEventListener("mouseout", startSlide);

/**
let slideshow = document.getElementById("slideshow");
let slideImg = document.getElementById("slideImg");
let prev= document.getElementById("prev");
let next = document.getElementById("next");

let index = 0;
let intervalId;
let images = [];

async function getImg () {
    try{
        let res = fetch("https://api.unsplash.com/photos/random?count=10&client_id=YOUR_UNSPLASH_ACCESS_KEY");
        let data = await res.json();
        images = data.map(i => i.urls.regular);
         showImg(0);
         startSlide();
    }
    catch(e){
         console.log("Error fetching images:", err);
    slideImg.src = "https://picsum.photos/500/300";
    }
}

function showImg(i) {
    slideImg.src = images[i];
}
function startSlide () {
    intervalId = setInterval(() => {
    index = (index+1)% images.length;
    showImg(index);
  }, 2000); 
} 

function stopSlide(){
     clearInterval(intervalId);
}

next.addEventListener("click" , () => {
    index = (index+1)%images.length;
    showImg(index);
});

prev.addEventListener("click" , () => {
    index = (index-1 +images.length )%images.length;
    showImg(index);
});

slideshow.addEventListener("mouseover", stopSlide);
slideshow.addEventListener("mouseout", startSlide);

getImg(); */