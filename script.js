// Typing Effect

const text =
[
"IT Professional",
"Microsoft 365 Specialist",
"Systems Administrator",
"PowerShell Enthusiast",
"Technology Problem Solver"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.getElementById('typing').textContent = letter;

    if(letter.length === currentText.length){

        count++;
        index = 0;

        setTimeout(type, 1500);

    } else {

        setTimeout(type, 100);

    }

})();

// Scroll Animations

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document
.querySelectorAll("section")
.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit", e => {

    e.preventDefault();

    alert(
        "Thank you for contacting David Schmidt!"
    );

});

// Back To Top

const topBtn =
document.getElementById("topBtn");

window.onscroll = () => {

    if(window.scrollY > 400){

        topBtn.style.display =
        "block";

    } else {

        topBtn.style.display =
        "none";
    }

};

topBtn.onclick = () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};
