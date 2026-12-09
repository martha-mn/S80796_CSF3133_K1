// Select all 4 required form fields, the progress bar, and status message
const trackedFields = document.querySelectorAll(".tracked-field");
const progressBar = document.getElementById("form-progress");
const progressStatus = document.getElementById("progress-status");
const membershipForm = document.getElementById("membership-form");

// Function to recalculate progress 
function updateFormProgress() {
    let filledCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    // Calculate percentage 
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Display message when all fields are completed
    if (percentage === 100) {
        progressStatus.textContent = "Ready to submit!";
    } else {
        progressStatus.textContent = "";
    }
}

// Attach listeners to update progress
trackedFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club!");
    membershipForm.reset();
    updateFormProgress();
});
