// Get HTML elements
const imageInput = document.getElementById("leafImage");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const statusText = document.getElementById("status");
const result = document.getElementById("result");

let selectedImage = null;

// Check if HTML elements exist
if (!imageInput || !preview || !analyzeBtn || !statusText || !result) {
    console.error("Some HTML elements are missing. Check index.html.");
}

// Upload image
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    // Check image format
    if (!file.type.startsWith("image/")) {
        statusText.textContent = "Please select a valid image.";
        return;
    }

    // Check image size
    if (file.size > 5 * 1024 * 1024) {
        statusText.textContent = "Image must be below 5 MB.";
        return;
    }

    selectedImage = file;

    // Display image preview
    const imageURL = URL.createObjectURL(file);

    preview.src = imageURL;
    preview.style.display = "block";

    // Enable analyze button
    analyzeBtn.disabled = false;

    statusText.textContent = "Image uploaded successfully!";

    result.hidden = true;
});

// Analyze button
analyzeBtn.addEventListener("click", function () {

    if (!selectedImage) {
        statusText.textContent = "Please upload an image first.";
        return;
    }

    result.hidden = false;

    document.getElementById("resultTitle").textContent =
        "Image Upload Successful!";

    document.getElementById("resultDescription").textContent =
        "Your tomato leaf image is ready for AI analysis.";

    document.getElementById("resultAdvice").textContent =
        "This is a demonstration, not an actual disease prediction.";

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});