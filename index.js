let textInput = document.getElementById("text-input");
let qrImage = document.getElementById("qr-image");
let generateBtn = document.getElementById("generate-btn");

generateBtn.addEventListener("click", () => {
    let input = textInput.value;
    if (input.trim() !== "") {
        let URL = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${input}`;
        qrImage.src = URL;
    }
});