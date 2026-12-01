
const images = [
    "AHbook.png",
    "KodakFilm.png",
    "world_peace.png",
    "Pyjamas.png",
    "RecordCleaningKit.png",
    "Job-offer.png",
    "Negative-Sleeves.png",
    "Binder.png",
    "MarvelSkyline.png",
    "Socks.png",
    "Jeans.png"
];

let currentImage = 0;
let timer;

const slide = document.getElementById("slide");

function showImage() {
    slide.classList.add("fade-out");

    setTimeout(() => {
        slide.src = images[currentImage];

        slide.onload = () => {
            slide.classList.remove("fade-out");
        };

        // Handle images that are already cached
        if (slide.complete) {
            slide.classList.remove("fade-out");
        }
    }, 500);
}

function nextImage() {
    currentImage = (currentImage + 1) % images.length;
    showImage();
    resetTimer();
}

function previousImage() {
    currentImage = (currentImage - 1 + images.length) % images.length;
    showImage();
    resetTimer();
}

function resetTimer() {
    clearInterval(timer);
    timer = setInterval(nextImage, 3000);
}

document.getElementById("next").addEventListener("click", nextImage);
document.getElementById("prev").addEventListener("click", previousImage);

timer = setInterval(nextImage, 3000);

function updateCountdown() {

    const now = new Date();
    let christmas = new Date(now.getFullYear(), 11, 25);

    if (now > christmas) {
        christmas = new Date(now.getFullYear() + 1, 11, 25);
    }

    const difference = christmas - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("countdown").innerHTML =
        String(days).padStart(2, '0') + ":" +
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);
