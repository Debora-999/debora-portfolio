
// ---------- ACTIVE NAVIGATION ----------

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ---------- HEADER SHADOW ----------

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 0 15px #ff004f";
    }
    else {
        header.style.boxShadow = "none";
    }

});


// ---------- CONTACT FORM ----------

const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const inputs = form.querySelectorAll("input");
    const textarea = form.querySelector("textarea");

    if(
        inputs[0].value === "" ||
        inputs[1].value === "" ||
        textarea.value === ""
    ){

        alert("Please fill in all fields.");

    }
    else{

        alert("Message sent successfully!");

        form.reset();

    }

});


// BUTTON 

const hireBtn = document.querySelector(".btn");

hireBtn.addEventListener("click", function(e){

    e.preventDefault();

    document.querySelector("#contact").scrollIntoView({

        behavior: "smooth"

    });

});


//IMAGE EFFECT

const profileImage = document.querySelector(".home-img img");

profileImage.addEventListener("mouseover", () => {

    profileImage.style.boxShadow =
    "0 0 40px #ff004f, 0 0 90px #ff004f";

});

profileImage.addEventListener("mouseout", () => {

    profileImage.style.boxShadow =
    "0 0 25px #ff004f, 0 0 60px #ff004f";

});


// ---------- WELCOME MESSAGE ----------

window.onload = function(){

    console.log("Welcome to Deborah's Portfolio!");

};