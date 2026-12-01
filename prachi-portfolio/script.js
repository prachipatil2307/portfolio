const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


const form = document.querySelector(".contact-form");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting me! 😊");

    form.reset();

});