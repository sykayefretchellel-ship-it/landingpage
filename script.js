let images = [
    "sql.png",
    "html.jpg",
    "css.png",
    "python.png",
    "java.png"
];

let index = 0;

let slide = document.getElementById("slide");
let prev = document.getElementById("prev");
let next = document.getElementById("next");

images.forEach(function (src) {
    const preloader = new Image();
    preloader.src = src;
});

function changeSlide(newIndex) {
    if (!slide) return;

    index = (newIndex + images.length) % images.length;
    slide.classList.add("fading");

    setTimeout(function () {
        slide.src = images[index];
        slide.classList.remove("fading");
    }, 150);
}

if (slide) {
    slide.src = images[index];
}

if (next) {
    next.addEventListener("click", function () {
        changeSlide(index + 1);
    });
}

if (prev) {
    prev.addEventListener("click", function () {
        changeSlide(index - 1);
    });
}

const skillItems = document.querySelectorAll(".skills .skill");

skillItems.forEach(function (skill) {
    skill.addEventListener("click", function () {
        const isAlreadyActive = skill.classList.contains("active");

        skillItems.forEach(function (item) {
            item.classList.remove("active");
        });

        if (!isAlreadyActive) {
            skill.classList.add("active");
        }
    });
});