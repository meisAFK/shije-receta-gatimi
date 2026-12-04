const images = [
    "images/pizza.jpg",
    "images/pasta.jpg",
    "images/salad.jpg"
];

let currentIndex = 0;

const sliderImage = document.getElementById("slider-image");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function updateSlider() {
    sliderImage.src = images[currentIndex];
    sliderImage.alt = ["Pizza", "Pasta", "Sallate"][currentIndex];
}

nextBtn.addEventListener("click", function () {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    updateSlider();
});

prevBtn.addEventListener("click", function () {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    updateSlider();
});