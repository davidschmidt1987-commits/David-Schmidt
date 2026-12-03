document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank you for visiting David Schmidt's portfolio. Your message has been received!"
    );

    this.reset();
});
