let images = [
"https://picsum.photos/800/400?4",
"https://picsum.photos/800/400?5",
"https://picsum.photos/800/400?6"
];

let current = 0;

function nextSlide(){

current++;

if(current >= images.length){
current = 0;
}

document.getElementById("slide").src = images[current];

}

function prevSlide(){

current--;

if(current < 0){
current = images.length - 1;
}

document.getElementById("slide").src = images[current];

}