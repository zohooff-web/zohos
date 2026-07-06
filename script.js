// =============================
// Today's Project Submission Portal
// script.js
// =============================

// Elements
const form = document.getElementById("projectForm");
const imageInput = document.getElementById("imageInput");
const chooseBtn = document.getElementById("chooseBtn");
const uploadBox = document.getElementById("uploadBox");
const previewImage = document.getElementById("previewImage");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const progressBar = document.querySelector(".progress-bar");
const progressText = document.getElementById("progressText");

const todayDate = document.getElementById("todayDate");

// =============================
// Auto Fill Today's Date
// =============================

const today = new Date().toISOString().split("T")[0];
todayDate.value = today;

// =============================
// Choose Button
// =============================

chooseBtn.addEventListener("click", function () {
    imageInput.click();
});

// =============================
// Upload Box Click
// =============================

uploadBox.addEventListener("click", function (e) {

    if (e.target !== chooseBtn) {
        imageInput.click();
    }

});

// =============================
// Image Preview
// =============================

imageInput.addEventListener("change", previewImageFile);

function previewImageFile() {

    const file = imageInput.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Only JPG, JPEG and PNG files are allowed.");

        imageInput.value = "";

        return;
    }

    if (file.size > 5 * 1024 * 1024) {

        alert("Maximum file size is 5MB.");

        imageInput.value = "";

        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {

        previewImage.src = e.target.result;

        previewImage.style.display = "block";

    };

    reader.readAsDataURL(file);

}

// =============================
// Drag & Drop
// =============================

uploadBox.addEventListener("dragover", function (e) {

    e.preventDefault();

    uploadBox.style.borderColor = "#16a34a";

});

uploadBox.addEventListener("dragleave", function () {

    uploadBox.style.borderColor = "#3b82f6";

});

uploadBox.addEventListener("drop", function (e) {

    e.preventDefault();

    uploadBox.style.borderColor = "#3b82f6";

    const files = e.dataTransfer.files;

    if (files.length > 0) {

        imageInput.files = files;

        previewImageFile();

    }

});

// =============================
// Submit
// =============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const project = document.getElementById("project").value.trim();

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    if (email === "" || !email.includes("@")) {

        alert("Enter a valid email.");

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Enter a valid 10 digit mobile number.");

        return;

    }

    if (project === "") {

        alert("Enter your project title.");

        return;

    }

    if (imageInput.files.length === 0) {

        alert("Please upload your screenshot.");

        return;

    }

    progressBar.style.width = "100%";

    progressText.innerHTML = "Submission Completed";

    const submitBtn = document.querySelector(".submitBtn");

    submitBtn.disabled = true;

    submitBtn.innerHTML = "Submitting...";

    setTimeout(function () {

        popup.style.display = "flex";

        submitBtn.disabled = false;

        submitBtn.innerHTML = "Submit Project";

    }, 1500);

});

// =============================
// Close Popup
// =============================

closePopup.addEventListener("click", function () {

    popup.style.display = "none";

    form.reset();

    previewImage.src = "";

    previewImage.style.display = "none";

    progressBar.style.width = "0%";

    progressText.innerHTML = "Waiting for submission...";

    todayDate.value = today;

});

// =============================
// Close Popup Outside
// =============================

window.addEventListener("click", function (e) {

    if (e.target === popup) {

        popup.style.display = "none";

    }

});