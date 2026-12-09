document.addEventListener("DOMContentLoaded", function () {

    // AUTOMATIC SLIDESHOW
    let slideIndex = 0;

    function showSlides() {
        let slides = document.getElementsByClassName("slide");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 3000); // Changes slide every 3 seconds
    }

    showSlides();


    // PROGRESS BAR 
    const progressBar = document.getElementById("progress-bar");
    const increaseBtn = document.getElementById("increase-progress");
    const resetBtn = document.getElementById("reset-progress");
    const shippingStatus = document.getElementById("shipping-status");

    let progress = 0;

    increaseBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress += 20;
            progressBar.style.width = progress + "%";
            progressBar.textContent = progress + "%";

            if (progress === 100) {
                shippingStatus.innerHTML = "<strong>Congratulations!</strong> You unlocked Free Express Shipping!";
            } else {
                shippingStatus.innerHTML = `Cart at <strong>$${progress}</strong> — add $${100 - progress} more for Free Express Shipping!`;
            }
        } else {
            alert("You have already unlocked Free Express Shipping!");
        }
    });

    resetBtn.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressBar.textContent = "0%";
        shippingStatus.innerHTML = "Add items to unlock <strong>Free Express Shipping</strong> ($100 goal)!";
    });


    // COLLAPSIBLE SECTION 
    const collapsibleButtons = document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

});

