
const images = document.querySelectorAll(".image-box");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let currentImages = [];
let currentIndex = 0;

// Filter Images
function filterImages(category, button) {

    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    images.forEach(image => {

        if (category === "all" ||
            image.dataset.category === category) {

            image.style.display = "block";

        } else {

            image.style.display = "none";

        }

    });
}

// Open Lightbox
images.forEach(image => {

    image.addEventListener("click", function() {

        currentImages = Array.from(images).filter(img => {
            return img.style.display !== "none";
        });

        currentIndex = currentImages.indexOf(this);

        showImage();

        lightbox.style.display = "flex";

    });

});

// Display Selected Image
function showImage() {

    lightboxImg.src =
        currentImages[currentIndex].querySelector("img").src;

}

// Next and Previous
function changeImage(direction) {

    currentIndex += direction;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    showImage();
}

// Close Lightbox
function closeLightbox() {

    lightbox.style.display = "none";

}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    if (lightbox.style.display !== "flex") {
        return;
    }

    if (event.key === "ArrowRight") {
        changeImage(1);
    }

    else if (event.key === "ArrowLeft") {
        changeImage(-1);
    }

    else if (event.key === "Escape") {
        closeLightbox();
    }

});

// Close when clicking outside the image
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});
