// Function to translate text
async function translateText() {

    // Get values from the page
    const sourceText =
        document.getElementById("sourceText").value.trim();

    const sourceLanguage =
        document.getElementById("sourceLanguage").value;

    const targetLanguage =
        document.getElementById("targetLanguage").value;

    const outputBox =
        document.getElementById("translatedText");

    // Check if user entered text
    if (sourceText === "") {
        alert("Please enter some text to translate.");
        return;
    }
    const cameraInput = document.getElementById("cameraInput");
const previewImage = document.getElementById("previewImage");

cameraInput.addEventListener("change", function () {

    const selectedFile = this.files[0];

    if (!selectedFile) {
        return;
    }

    const imageURL = URL.createObjectURL(selectedFile);

    previewImage.src = imageURL;
    previewImage.style.display = "block";
});

    // Show loading message
    outputBox.value = "Translating...";

    try {

        const apiURL =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${sourceLanguage}|${targetLanguage}`;

        const response = await fetch(apiURL);

        const result = await response.json();

        outputBox.value =
            result.responseData.translatedText;

    } catch (error) {

        console.error("Translation Error:", error);

        outputBox.value =
            "Sorry! Unable to translate at the moment.";
    }
}