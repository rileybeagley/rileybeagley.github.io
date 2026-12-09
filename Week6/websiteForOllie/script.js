//navigation//

//html elements
let drawer = document.getElementById("drawer");
let nav = document.getElementById("nav");
let close = document.getElementById("close");

//menu button click
drawer.addEventListener("click", function(event) {
    openMenu();
});

//close button click
close.addEventListener("click", function(event) {
    closeMenu();
});

//open the nav menu
function openMenu() {
    nav.style.left = "0px";
}

//close nav menu
function closeMenu() {
    nav.style.left = "-400px";
}

//biography popup//

//html elements
let readMoreButton = document.getElementById("readMore");
let biographyPopup = document.getElementById("biographyPopup");
let closeBiography = document.getElementById("closeReadMore");

//open biography click
readMoreButton.addEventListener("click", function(event) {
    openBiography();
});

//close biography click
closeBiography.addEventListener("click", function(event) {
    closeBiographyPopup();
});

//open biography
function openBiography() {
    biographyPopup.style.display = "flex";
}

//close biography
function closeBiographyPopup() {
    biographyPopup.style.display = "none";
}

//close biography click
biographyPopup.addEventListener("click", function(event) {
    if (event.target === biographyPopup) {
        closeBiographyPopup();
    }
});

//product img hover//

//product cards
let products = document.querySelectorAll(".product-card");

//mouse over n out
products.forEach(function(product) {

    product.addEventListener("mouseover", function(event) {
        changeProductStyle(product);
    });

    product.addEventListener("mouseout", function(event) {
        resetProductStyle(product);
    });

});

//change product appearance
function changeProductStyle(product) {
    product.style.transform = "scale(1.04)";
    product.style.opacity = "0.7";
}

//reset product appearance
function resetProductStyle(product) {
    product.style.transform = "scale(1)";
    product.style.opacity = "1";
}


//faq//

//faq qs
let question1 = document.getElementById("question1");
let question2 = document.getElementById("question2");
let question3 = document.getElementById("question3");

//question clicks
question1.addEventListener("click", function(event) {
    toggleFAQ("answer1", question1);
});

question2.addEventListener("click", function(event) {
    toggleFAQ("answer2", question2);
});

question3.addEventListener("click", function(event) {
    toggleFAQ("answer3", question3);
});

//open or close faq dropdowns
function toggleFAQ(answerID, question) {

    let answer = document.getElementById(answerID);

    if (answer.style.display === "block") {

        answer.style.display = "none";
        question.querySelector("span").innerHTML = "+";

    } else {

        answer.style.display = "block";
        question.querySelector("span").innerHTML = "−";

    }

}


//newsletter email//

//newsletter elements
let email = document.getElementById("email");
let newsletterForm = document.getElementById("newsletterForm");
let message = document.getElementById("message");

//email box click
email.addEventListener("focus", function(event) {
    highlightInput();
});

//highlight email input
function highlightInput() {
    email.style.border = "2px solid white";
}

//newsletter submission
newsletterForm.addEventListener("submit", function(event) {

    //prevent the page from refreshing
    event.preventDefault();

    subscribeUser();

});

//confirmation subscription message
function subscribeUser() {

    let userEmail = email.value;

    message.innerHTML =
        "Thank you for subscribing! We appreciate your support.";

    email.value = "";

}
