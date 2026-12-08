function changeTheme() {
    document.body.classList.toggle("light");

    const button = document.querySelector(".theme-btn");

    if (document.body.classList.contains("light")) {
        button.innerHTML = "🌙 Dark Mode";
    } else {
        button.innerHTML = "☀ Change Theme";
    }

/* VANISHING NAVIGATION BAR */

let lastScrollPosition = 0;

const navbar = document.querySelector("nav");

window.addEventListener("scroll", function () {

    if (!navbar) return;

    let currentScroll =
        window.pageYOffset ||
        document.documentElement.scrollTop;

    // Keep navbar visible at the top
    if (currentScroll <= 80) {
        navbar.classList.remove("nav-hidden");
        lastScrollPosition = currentScroll;
        return;
    }

    // Scrolling down = hide navbar
    if (currentScroll > lastScrollPosition) {
        navbar.classList.add("nav-hidden");
    }

    // Scrolling up = show navbar
    else {
        navbar.classList.remove("nav-hidden");
    }

    lastScrollPosition = currentScroll;
    
 });
    

function filterGallery(category, button) {
    const items = document.querySelectorAll(".gallery-item");
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    items.forEach(item => {
        if (category === "all" || item.classList.contains(category)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

function openImage(image) {
    const viewer = document.getElementById("imageViewer");
    const expanded = document.getElementById("expandedImage");

    expanded.src = image.src;
    viewer.style.display = "flex";
}

function closeImage() {
    document.getElementById("imageViewer").style.display = "none";

const galleries = {
    first: [
        "technical2.jpg",
        "technical3.jpg",
        "technical4.jpg"
    ],

    second: [
        "hardware2.jpg",
        "hardware3.jpg",
        "hardware4.jpg"
    ],

    third: [
        "images/third1.jpg",
        "images/third2.jpg",
        "images/third3.jpg"
    ],

    ojt: [
        "images/ojt1.jpg",
        "images/ojt2.jpg",
        "images/ojt3.jpg"
    ]
};

function showGallery(category) {
    const gallery = document.getElementById("photoGallery");

    gallery.innerHTML = "";

    galleries[category].forEach(photo => {
        const img = document.createElement("img");

        img.src = photo;
        img.alt = category + " memory";

        gallery.appendChild(img);
    });
}

});
ument.addEventListener("DOMContentLoaded", function () {

    const welcomeScreen = document.getElementById("welcomeScreen");
    const enterButton = document.getElementById("enterButton");

    if (!welcomeScreen || !enterButton) {
        console.log("Welcome screen elements not found!");
        return;
    }

    // Hide the blog scrolling initially
    document.body.style.overflow = "hidden";

    enterButton.addEventListener("click", function () {

        welcomeScreen.classList.add("hide");

        document.body.style.overflow = "auto";

        console.log("Welcome screen closed!");

    });
  
